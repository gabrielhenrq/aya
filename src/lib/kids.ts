import { itemById } from "@/data/catalog";
import type { AppState, CatalogItem, Profile } from "@/types";
import { isFinished, visibleItems } from "./catalog";

/** Para a criança só existem dois tipos: missão (faz sozinha ou em casa) e passeio (precisa de um adulto). */
export const missionsFor = (profile: Profile) => visibleItems(profile).filter((i) => !i.action);
export const outingsFor = (profile: Profile) => visibleItems(profile).filter((i) => i.action);

export function progressOf(item: CatalogItem, journey: AppState["journey"]) {
  const entry = journey.find((j) => j.itemId === item.id);
  return { done: Math.min(entry?.done ?? 0, item.steps.length), finished: !!entry && isFinished(entry, item) };
}

/** A missão que faz sentido agora: a que já começou ou a primeira que falta. */
export function nextMission(profile: Profile, journey: AppState["journey"], except?: string): CatalogItem | undefined {
  const open = missionsFor(profile).filter((i) => i.id !== except && !progressOf(i, journey).finished);
  return open.find((i) => progressOf(i, journey).done > 0) ?? open[0];
}

export const toSentences = (text: string) => text.split(/(?<=[.!?])\s+/);

const kidsOnly = ["/passeios", "/figurinhas", "/ajuda"];
const kidsInstead: Record<string, string> = {
  "/explorar": "/inicio", "/educacao": "/inicio", "/jornada": "/figurinhas",
  "/oportunidades": "/passeios", "/comunidade": "/passeios", "/rede-de-apoio": "/ajuda",
};

/** Telas de um público abertas por outro (link salvo, troca de perfil) vão para a equivalente. */
export function redirectFor(path: string, child: boolean): string | undefined {
  // Apoios é conversa de adulto: a criança vai para a Ajuda, que mostra a quem pedir.
  if (child && path.startsWith("/apoios")) return "/ajuda";
  return child ? kidsInstead[path] : kidsOnly.includes(path) ? "/inicio" : undefined;
}

/** Qual botão do menu infantil fica aceso, inclusive dentro de um item. */
export function kidsSection(path: string): string {
  const item = itemById.get(path.split("/")[2] ?? "");
  return item ? (item.action ? "/passeios" : "/inicio") : path;
}
