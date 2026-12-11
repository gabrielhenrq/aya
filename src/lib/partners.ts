import { actions } from "@/config/actions";
import { nicheById, partnerTypes } from "@/config/niches";
import { itemById } from "@/data/catalog";
import { partnerById, partners } from "@/data/partners";
import type { NicheId, Partner, Profile } from "@/types";
import { ageFilter, itemHref, normalize } from "./catalog";

export const partnerHref = (p: Partner) => `/apoios/${p.id}`;

/** Mesmo limite de idade do catálogo. Crianças não veem Apoios: quem procura é o responsável. */
export const visiblePartners = (profile: Profile): Partner[] => partners.filter(ageFilter(profile));

/** Palavras de ligação, ignoradas para aceitar frases inteiras, como "fui demitida sem receber". */
const filler = new Set("a as o os um uma de da do das dos e em no na nos nas me meu minha meus minhas eu com para por pra que se sem ao nao fui estou tenho preciso quero ajuda".split(" "));
const wordsOf = (text: string) => normalize(text).split(/[^a-z0-9]+/).filter(Boolean);

/**
 * Compara começos de palavra, para "terapia" não trazer fisioterapia e "advogados" achar advogado.
 * Com `loose`, quando ninguém tem todas as palavras, mostra quem tem mais delas.
 */
export function searchPartners(list: Partner[], query: string, loose = false): Partner[] {
  const terms = wordsOf(query).filter((t) => !filler.has(t)).map((t) => (t.length > 4 ? t.replace(/s$/, "") : t));
  if (!terms.length) return list;
  const scored = list.map((p) => {
    const niche = nicheById[p.niche];
    const words = wordsOf([p.title, p.role, p.summary, ...p.helps, p.place ?? "", partnerTypes[p.type], niche.label, niche.words].join(" "));
    return { p, hits: terms.filter((t) => words.some((w) => w.startsWith(t))).length };
  });
  const full = scored.filter((s) => s.hits === terms.length);
  const found = full.length || !loose ? full : scored.filter((s) => s.hits > 0).sort((a, b) => b.hits - a.hits);
  return found.map((s) => s.p);
}

/** Parceiros das áreas ligadas aos interesses da pessoa, um por área, para o painel não repetir. */
export function recommendPartners(profile: Profile, limit = 3): Partner[] {
  const score = (id: NicheId) => nicheById[id].interests.filter((i) => profile.interests.includes(i)).length;
  const seen = new Set<NicheId>();
  return visiblePartners(profile)
    .filter((p) => score(p.niche) > 0 && !seen.has(p.niche) && seen.add(p.niche))
    .sort((a, b) => score(b.niche) - score(a.niche))
    .slice(0, limit);
}

/** Para onde um pedido aponta: item do catálogo ou parceiro. */
export function requestTarget(id: string): { title: string; href: string; registered: string } | undefined {
  const item = itemById.get(id);
  if (item?.action) return { title: item.title, href: itemHref(item), registered: actions[item.action].registered };
  const partner = partnerById.get(id);
  return partner && { title: partner.title, href: partnerHref(partner), registered: actions.agendamento.registered };
}
