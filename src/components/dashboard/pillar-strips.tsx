import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Pattern } from "@/components/ui/pattern";
import { pillars } from "@/config/pillars";
import { cn } from "@/lib/cn";
import type { AgeGroup } from "@/types";

/** Os quatro acessos formam um único pano, sem vãos entre as tiras. */
export function PillarStrips({ group }: { group: AgeGroup }) {
  return (
    <nav aria-label="Áreas da plataforma" className="grid overflow-hidden rounded-panel sm:grid-cols-2 xl:grid-cols-4">
      {pillars.map(({ id, label, blurb, icon: Icon, panel }) => (
        <Link key={id} href={`/${id}`} className={cn("group grid grid-cols-[4.5rem_1fr] focus-visible:z-10 focus-visible:-outline-offset-4 focus-visible:outline-background sm:grid-cols-1", panel)}>
          <span aria-hidden className={cn("block h-full overflow-hidden transition-opacity group-hover:opacity-75 sm:h-24", id === "comunidade" && "text-accent")}><Pattern pillar={id} size={36} /></span>
          <span className="flex flex-col p-4 sm:min-h-40 sm:p-5">
            <span className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-display text-lg font-bold"><Icon aria-hidden className="size-5" />{label}</span>
              <ArrowUpRight aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span className="mt-1 leading-snug sm:mt-2">{blurb[group]}</span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
