"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useApp, useProfile } from "@/hooks/use-app";
import { itemHref, visibleItems } from "@/lib/catalog";
import { closingDay } from "@/lib/dates";

/** Oportunidades: o que encerra primeiro e ainda não foi pedido. */
export function Deadlines() {
  const profile = useProfile();
  const { requests } = useApp();
  const items = visibleItems(profile)
    .filter((i) => i.pillar === "oportunidades" && i.closesInDays && !requests.some((r) => r.itemId === i.id))
    .sort((a, b) => (a.closesInDays ?? 0) - (b.closesInDays ?? 0))
    .slice(0, 3);
  if (!items.length) return null;

  return (
    <section aria-labelledby="prazos" className="rounded-panel bg-primary p-5 text-surface sm:p-8">
      <h2 id="prazos" className="title-section">Encerram primeiro</h2>
      <ul className="mt-4 grid gap-x-8 md:grid-cols-3">
        {items.map((item) => (
          <li key={item.id} className="group relative border-t border-surface/25 py-4">
            <p><span className="font-display text-3xl font-extrabold text-accent">{item.closesInDays}</span> {item.closesInDays === 1 ? "dia" : "dias"}, até {closingDay(item.closesInDays ?? 0)}</p>
            <h3 className="mt-2 flex items-start justify-between gap-3 text-lg leading-snug font-bold">
              <Link href={itemHref(item)} className="underline-offset-4 group-hover:underline after:absolute after:inset-0 focus-visible:outline-accent">{item.title}</Link>
              <ArrowRight aria-hidden className="mt-0.5 size-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
            </h3>
            {item.pay && <p className="mt-1 text-sm text-surface/85">{item.pay}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
