"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/display";
import { itemById } from "@/data/catalog";
import { itemHref } from "@/lib/catalog";
import type { JourneyEntry } from "@/types";

export function JourneyList({ entries }: { entries: JourneyEntry[] }) {
  return (
    <ul className="space-y-6">
      {entries.map(({ itemId, done }) => {
        const item = itemById.get(itemId);
        if (!item) return null;
        const next = item.steps[done];
        return (
          <li key={itemId} className="group relative">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-bold"><Link href={itemHref(item)} className="underline-offset-4 group-hover:underline after:absolute after:inset-0">{item.title}</Link></h3>
              <ArrowRight aria-hidden className="mt-0.5 size-5 shrink-0 text-secondary transition-transform group-hover:translate-x-1" />
            </div>
            <p className="mt-1 mb-2.5 text-sm text-muted">{next ? `Próxima etapa: ${next.title.toLowerCase()}` : "Concluída"}</p>
            <Progress value={done} max={item.steps.length} label={`Progresso em ${item.title}`} />
          </li>
        );
      })}
    </ul>
  );
}
