"use client";

import Link from "next/link";
import { DemoTag, SectionHeader } from "@/components/ui/display";
import { useProfile } from "@/hooks/use-app";
import { itemHref, visibleItems } from "@/lib/catalog";
import { formatSession, nextSessions } from "@/lib/dates";

/** Comunidade: próximos encontros do bairro, em ordem de data. */
export function Agenda() {
  const profile = useProfile();
  const events = visibleItems(profile)
    .filter((i) => i.pillar === "comunidade")
    .flatMap((item) => nextSessions(item).map((date) => ({ item, date })))
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 6);

  return (
    <section>
      <SectionHeader title="Próximos encontros" />
      <ul className="grid gap-x-10 md:grid-cols-2">
        {events.map(({ item, date }) => (
          <li key={item.id + date.toISOString()} className="group relative flex items-center gap-4 border-t border-line py-3.5">
            <time dateTime={date.toISOString()} className="w-14 shrink-0 text-center">
              <span className="sr-only">{formatSession(date)}</span>
              <span aria-hidden className="block font-display text-2xl leading-none font-extrabold text-secondary">{date.getDate()}</span>
              <span aria-hidden className="text-sm text-muted">{date.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "")}</span>
            </time>
            <div className="min-w-0">
              <h3 className="font-bold"><Link href={itemHref(item)} className="underline-offset-4 group-hover:underline after:absolute after:inset-0">{item.title}</Link></h3>
              <p className="text-sm text-muted">{date.toLocaleDateString("pt-BR", { weekday: "long" })}, {date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}. {item.place}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3"><DemoTag>Agenda de demonstração</DemoTag></p>
    </section>
  );
}
