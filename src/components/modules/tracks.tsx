"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/display";
import { itemById } from "@/data/catalog";
import { tracks } from "@/data/tracks";
import { useApp, useProfile } from "@/hooks/use-app";
import { isFinished, itemHref, visibleItems } from "@/lib/catalog";
import { cn } from "@/lib/cn";

/** Educação: sequências de conteúdo com progresso calculado pela jornada. */
export function Tracks() {
  const profile = useProfile();
  const { journey } = useApp();
  const visible = new Set(visibleItems(profile).map((i) => i.id));
  const finished = new Set(journey.filter((j) => { const item = itemById.get(j.itemId); return item && isFinished(j, item); }).map((j) => j.itemId));
  const list = tracks
    .filter((t) => t.audiences.includes(profile.ageGroup))
    .map((t) => ({ ...t, items: t.itemIds.filter((id) => visible.has(id)).flatMap((id) => itemById.get(id) ?? []) }))
    .filter((t) => t.items.length > 1);

  return (
    <section>
      <SectionHeader title="Trilhas para seguir em ordem" />
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
        {list.map((t) => {
          const next = t.items.findIndex((i) => !finished.has(i.id));
          return (
            <div key={t.id} className="border-t-4 border-secondary pt-4">
              <h3 className="text-lg font-bold">{t.title}</h3>
              <p className="text-muted">{t.text}</p>
              <ol className="mt-4">
                {t.items.map((item, i) => {
                  const done = finished.has(item.id);
                  return (
                    <li key={item.id} className="group relative flex gap-3 pb-4 last:pb-0">
                      {i < t.items.length - 1 && <span aria-hidden className={cn("absolute top-7 bottom-0 left-[0.8125rem] w-0.5", done ? "bg-support-dark" : "bg-line")} />}
                      <span aria-hidden className={cn("grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold", done ? "bg-support-dark text-surface" : i === next ? "bg-secondary text-surface" : "bg-sunken")}>{done ? <Check className="size-4" strokeWidth={3} /> : i + 1}</span>
                      <div>
                        <Link href={itemHref(item)} className="font-medium underline-offset-4 group-hover:underline after:absolute after:inset-0">{item.title}{done && <span className="sr-only"> (concluído)</span>}</Link>
                        <p className="text-sm text-muted">{item.kind}, {item.effort.toLowerCase()}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      </div>
    </section>
  );
}
