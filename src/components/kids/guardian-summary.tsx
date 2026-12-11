"use client";

import { RequestList } from "@/components/catalog/request-list";
import { Card, DemoTag, Progress, SectionHeader } from "@/components/ui/display";
import { useApp, useProfile } from "@/hooks/use-app";
import { missionsFor, progressOf } from "@/lib/kids";

/** O que o responsável acompanha: missões da criança e passeios combinados. */
export function GuardianSummary() {
  const profile = useProfile();
  const { journey, requests } = useApp();
  const missions = missionsFor(profile).map((item) => ({ item, ...progressOf(item, journey) }));
  const active = missions.filter((m) => m.done > 0);

  return (
    <section className="mb-12 grid gap-6 md:grid-cols-2">
      <Card>
        <SectionHeader title={`Missões de ${profile.name}`} />
        <p className="text-muted">{missions.filter((m) => m.finished).length} de {missions.length} terminadas</p>
        <ul className="mt-4 space-y-4">
          {active.map(({ item, done }) => (
            <li key={item.id}><p className="mb-1.5 font-medium">{item.title}</p><Progress value={done} max={item.steps.length} label={`Progresso em ${item.title}`} /></li>
          ))}
        </ul>
        <p className="mt-4"><DemoTag>O perfil começa com duas missões de exemplo</DemoTag></p>
      </Card>
      <Card>
        <SectionHeader title="Passeios combinados" />
        {requests.length ? <RequestList requests={requests} /> : <p className="text-muted">Nenhum ainda. Quando a criança escolher um passeio, o pedido passa por você e pelo seu PIN.</p>}
      </Card>
    </section>
  );
}
