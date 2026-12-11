"use client";

import type { ReactNode } from "react";
import { Agenda } from "@/components/modules/agenda";
import { Deadlines } from "@/components/modules/deadlines";
import { Demands } from "@/components/modules/demands";
import { NeedFinder } from "@/components/modules/need-finder";
import { Tracks } from "@/components/modules/tracks";
import { DemoTag, EmptyState } from "@/components/ui/display";
import { Pattern } from "@/components/ui/pattern";
import { pillarById } from "@/config/pillars";
import { useProfile } from "@/hooks/use-app";
import { recommend } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import type { PillarId } from "@/types";
import { FilteredList } from "./filtered-list";
import { SupportChannels } from "./support-channels";

/** O que só existe em cada módulo, acima da lista comum. */
const highlights: Record<PillarId, ReactNode> = {
  educacao: <Tracks />,
  oportunidades: <Deadlines />,
  "rede-de-apoio": <NeedFinder />,
  comunidade: <><Agenda /><Demands /></>,
};

const listTitle: Record<PillarId, string> = {
  educacao: "Tudo para aprender",
  oportunidades: "Todas as oportunidades",
  "rede-de-apoio": "Serviços e orientações",
  comunidade: "Projetos e encontros",
};

export function ModuleView({ pillarId }: { pillarId: PillarId }) {
  const profile = useProfile();
  const pillar = pillarById[pillarId];
  // Mesma ordem das recomendações: primeiro o que combina com interesses e objetivos. Demandas têm seção própria.
  const items = recommend(profile).map((r) => r.item).filter((i) => i.pillar === pillarId && !i.support);
  return (
    <div className="space-y-12">
      <header className={cn("grid overflow-hidden rounded-panel sm:grid-cols-[1fr_minmax(8rem,30%)]", pillar.panel)}>
        <div className="p-6 sm:p-10">
          <h1 className="title-page">{pillar.label}</h1>
          <p className="mt-2 max-w-md text-lg">{pillar.blurb[profile.ageGroup]}</p>
        </div>
        <div aria-hidden className={cn("h-16 sm:h-full", pillarId === "comunidade" && "text-accent")}><Pattern pillar={pillarId} size={44} /></div>
      </header>
      {highlights[pillarId]}
      <section>
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="title-section">{listTitle[pillarId]}</h2>
          <DemoTag />
        </div>
        {items.length ? <FilteredList items={items} /> : <EmptyState title="Ainda não há nada aqui para a sua faixa etária" text="Veja as outras áreas pelo menu." />}
      </section>
      {pillarId === "rede-de-apoio" && <SupportChannels />}
    </div>
  );
}
