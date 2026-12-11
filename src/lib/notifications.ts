import type { Profile } from "@/types";
import { itemHref, recommend } from "./catalog";
import { closingDay } from "./dates";

/** Avisos de demonstração, montados a partir do perfil. */
export function notificationsFor(profile: Profile) {
  const [closing] = recommend(profile)
    .map((r) => r.item)
    .filter((i) => i.closesInDays)
    .sort((a, b) => (a.closesInDays ?? 0) - (b.closesInDays ?? 0));
  return [
    { id: "bem-vindo", title: "Seu painel está pronto", detail: "As sugestões seguem os interesses que você escolheu.", href: "/inicio" },
    ...(closing ? [{ id: `prazo-${closing.id}`, title: closing.title, detail: `Inscrições até ${closingDay(closing.closesInDays ?? 0)}.`, href: itemHref(closing) }] : []),
    { id: "apoio", title: "Do que você precisa agora?", detail: "Telefones e orientações reunidos por situação.", href: "/rede-de-apoio" },
    { id: "comunidade", title: "Encontros na comunidade", detail: "Veja o que acontece nos próximos dias.", href: "/comunidade" },
  ];
}
