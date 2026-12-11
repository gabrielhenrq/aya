import { audience } from "@/config/audience";
import { pillarById } from "@/config/pillars";
import { catalog } from "@/data/catalog";
import type { AgeGroup, CatalogItem, InterestId, JourneyEntry, Profile } from "@/types";

export const itemHref = (item: CatalogItem) => `/${item.pillar}/${item.id}`;

export const isFinished = (entry: JourneyEntry, item: CatalogItem) => entry.done >= item.steps.length;

export const normalize = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Regra de idade da plataforma, usada pelo catálogo e pelos parceiros. */
export function ageFilter(profile: Profile) {
  const age = audience[profile.ageGroup].ageRanges.find((r) => r.value === profile.ageRange)?.min ?? 0;
  // A faixa 13-15 inclui quem já pode ser aprendiz (14+), por isso a comparação usa o teto da faixa.
  const ceiling = profile.ageRange === "13-15" ? 15 : age;
  return (i: { audiences: AgeGroup[]; minAge?: number }) => i.audiences.includes(profile.ageGroup) && (i.minAge ?? 0) <= ceiling;
}

/** Única porta de acesso ao catálogo: aplica o limite de idade do perfil em todas as telas. */
export const visibleItems = (profile: Profile): CatalogItem[] => catalog.filter(ageFilter(profile));

export function searchItems(items: CatalogItem[], query: string): CatalogItem[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return items;
  return items.filter((i) => {
    const text = normalize([i.title, i.summary, i.kind, i.format, i.org ?? "", i.place ?? "", pillarById[i.pillar].label, ...i.interests].join(" "));
    return terms.every((t) => text.includes(t));
  });
}

export interface Recommendation {
  item: CatalogItem;
  reason?: InterestId;
}

export function recommend(profile: Profile): Recommendation[] {
  const goalInterests = audience[profile.ageGroup].goals
    .filter((g) => profile.goals.includes(g.id))
    .flatMap((g) => g.interests);
  return visibleItems(profile)
    .map((item) => {
      const matches = item.interests.filter((i) => profile.interests.includes(i));
      const score = matches.length * 2 + item.interests.filter((i) => goalInterests.includes(i)).length;
      return { item, reason: matches[0], score };
    })
    .sort((a, b) => b.score - a.score);
}

/** Outros itens da mesma área, com mais interesses em comum primeiro. */
export function related(item: CatalogItem, profile: Profile): CatalogItem[] {
  const common = (other: CatalogItem) => other.interests.filter((i) => item.interests.includes(i)).length;
  return visibleItems(profile)
    .filter((i) => i.id !== item.id && i.pillar === item.pillar)
    .sort((a, b) => common(b) - common(a))
    .slice(0, 3);
}

/**
 * Duas atividades já iniciadas, para o painel de demonstração não nascer vazio.
 * Só entram conteúdos de estudo e carreira, sem inscrição: não sugerimos um pedido que a pessoa
 * não fez nem uma situação delicada (racismo, benefício) que ela não contou.
 */
export function demoJourney(profile: Profile): JourneyEntry[] {
  return recommend(profile)
    .filter(({ item }) => !item.action && (item.pillar === "educacao" || item.pillar === "oportunidades"))
    .slice(0, 2)
    .map(({ item }, index) => ({ itemId: item.id, done: index === 0 ? 2 : 1 }));
}
