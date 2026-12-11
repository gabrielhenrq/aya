"use client";

import Link from "next/link";
import { ItemList } from "@/components/catalog/item-row";
import { JourneyList } from "@/components/catalog/journey-list";
import { RequestList } from "@/components/catalog/request-list";
import { buttonClass } from "@/components/ui/button";
import { Badge, Card, DemoTag, EmptyState, PageHeader, SectionHeader } from "@/components/ui/display";
import { audience } from "@/config/audience";
import { itemById } from "@/data/catalog";
import { useApp, useProfile } from "@/hooks/use-app";
import { isFinished } from "@/lib/catalog";

export function JourneyView() {
  const profile = useProfile();
  const { journey, favorites, requests } = useApp();
  const isDone = (j: (typeof journey)[number]) => { const item = itemById.get(j.itemId); return !!item && isFinished(j, item); };
  const ongoing = journey.filter((j) => !isDone(j));
  const finished = journey.filter(isDone);
  const saved = favorites.flatMap((id) => itemById.get(id) ?? []);
  const goals = audience[profile.ageGroup].goals.filter((g) => profile.goals.includes(g.id));

  return (
    <div className="space-y-10">
      <PageHeader title="Minha jornada" description="O que você começou, concluiu e guardou para depois."><DemoTag /></PageHeader>
      <div className="flex flex-wrap items-center gap-2"><span className="text-muted">Seus objetivos</span>{goals.map((g) => <Badge key={g.id}>{g.label}</Badge>)}</div>
      <div className="grid gap-10 lg:grid-cols-2">
        <section>
          <SectionHeader title="Em andamento" />
          {ongoing.length ? <Card><JourneyList entries={ongoing} /></Card> : (
            <EmptyState title="Nada em andamento" text="Abra uma atividade e conclua a primeira etapa. Ela aparece aqui."><Link href="/explorar" className={buttonClass({ size: "sm" })}>Explorar</Link></EmptyState>
          )}
          {finished.length > 0 && <div className="mt-8"><SectionHeader title="Concluídas" /><Card><JourneyList entries={finished} /></Card></div>}
        </section>
        <div className="space-y-10">
          <section>
            <SectionHeader title="Inscrições e agendamentos" />
            {requests.length ? <Card><RequestList requests={requests} /></Card> : <EmptyState title="Nenhum pedido feito" text="Inscrições, candidaturas e horários marcados ficam reunidos aqui." />}
          </section>
          <section>
            <SectionHeader title="Salvos" />
            {saved.length ? <ItemList items={saved} /> : <EmptyState title="Nenhum item salvo" text="Use o marcador ao lado de cada item para guardar e voltar depois." />}
          </section>
        </div>
      </div>
    </div>
  );
}
