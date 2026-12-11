"use client";

import Link from "next/link";
import { ItemList } from "@/components/catalog/item-row";
import { JourneyList } from "@/components/catalog/journey-list";
import { RequestList } from "@/components/catalog/request-list";
import { SupportChannels } from "@/components/catalog/support-channels";
import { buttonClass } from "@/components/ui/button";
import { PartnerGrid } from "@/components/partners/partner-card";
import { Card, DemoTag, EmptyState, SectionHeader } from "@/components/ui/display";
import { audience, interestLabel } from "@/config/audience";
import { useApp, useProfile } from "@/hooks/use-app";
import { recommend, visibleItems } from "@/lib/catalog";
import { isUpcoming } from "@/lib/dates";
import { recommendPartners } from "@/lib/partners";
import { PillarStrips } from "./pillar-strips";

export function Dashboard() {
  const profile = useProfile();
  const { journey, requests } = useApp();
  const content = audience[profile.ageGroup];
  const items = visibleItems(profile);
  const active = journey.slice(0, 3);
  const activeIds = new Set(active.map((j) => j.itemId));
  const suggestions = recommend(profile).filter(({ item }) => !activeIds.has(item.id) && item.pillar !== "comunidade").slice(0, 4);
  const reasons = new Map(suggestions.map(({ item, reason }) => [item.id, reason && `Porque você escolheu ${interestLabel[reason]}`]));
  const community = items.filter((i) => i.pillar === "comunidade").slice(0, 3);

  const agenda = requests.filter((r) => isUpcoming(r.slot)).sort((a, b) => (a.slot ?? "").localeCompare(b.slot ?? "")).slice(0, 3);

  const partners = recommendPartners(profile, 2);

  const stats = [
    [items.filter((i) => i.pillar === "educacao").length, "conteúdos de educação"],
    [items.filter((i) => i.pillar === "oportunidades").length, "oportunidades"],
    [items.filter((i) => i.pillar === "rede-de-apoio").length, "serviços e orientações"],
    [items.filter((i) => i.pillar === "comunidade").length, "projetos e demandas"],
  ] as const;

  const recommendations = (
    <section className="min-w-0">
      <SectionHeader title={content.recommendationsTitle} href="/explorar" linkLabel="Ver tudo" />
      {suggestions.length
        ? <ItemList items={suggestions.map((s) => s.item)} note={(i) => reasons.get(i.id)} />
        : <EmptyState title="Você já começou tudo o que sugerimos" text="Explore outras áreas para encontrar mais." />}
      <DemoTag>Sugestões de exemplo, não são ofertas reais</DemoTag>
    </section>
  );

  const progress = (
    <div className="space-y-5">
      {agenda.length > 0 && <Card><SectionHeader title="Seus compromissos" href="/jornada" linkLabel="Ver todos" /><RequestList requests={agenda} /></Card>}
      <Card>
        <SectionHeader title={content.journeyTitle} href="/jornada" linkLabel="Abrir" />
        {active.length ? <><JourneyList entries={active} /><p className="mt-5"><DemoTag>O painel começa com duas atividades de exemplo</DemoTag></p></> : (
          <div className="space-y-4"><p className="text-muted">Nada em andamento. Escolha algo e acompanhe cada etapa por aqui.</p><Link href="/explorar" className={buttonClass({ variant: "secondary", size: "sm" })}>Explorar</Link></div>
        )}
      </Card>
    </div>
  );

  return (
    <div className="space-y-12">
      <section className="space-y-7">
        <div>
          <h1 className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight break-words sm:text-5xl">Olá, {profile.name}.<br />Que bom ter você por aqui.</h1>
          <p className="mt-3 text-lg text-muted">{content.subtitle}</p>
        </div>
        <PillarStrips group={profile.ageGroup} />
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-muted">Ir direto para</span>
          {content.shortcuts.map((id) => (
            <Link key={id} href={`/explorar?interesse=${id}`} className="inline-flex min-h-10 items-center rounded-full border border-line bg-surface px-4 text-sm font-medium hover:border-primary">{interestLabel[id]}</Link>
          ))}
        </div>
      </section>

      <div className="grid gap-10 lg:grid-cols-[3fr_2fr]">
        {recommendations}{progress}
      </div>

      {partners.length > 0 && (
        <section>
          <SectionHeader title="Converse com quem entende do assunto" href="/apoios" linkLabel="Ver todos os apoios" />
          <PartnerGrid partners={partners} />
          <p className="mt-3"><DemoTag>Parceiros fictícios</DemoTag></p>
        </section>
      )}

      {profile.ageGroup === "idoso" && <SupportChannels />}

      <section>
        <SectionHeader title="Na comunidade" href="/comunidade" linkLabel="Ver comunidade" />
        <ItemList items={community} />
        <DemoTag>Projetos de exemplo</DemoTag>
      </section>

      <section className="border-t-4 border-primary pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="title-section">Na plataforma, para o seu perfil</h2><DemoTag>Contagem dos exemplos cadastrados</DemoTag></div>
        <dl className="mt-5 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end"><dt className="text-muted">{label}</dt><dd className="font-display text-4xl font-extrabold">{value}</dd></div>
          ))}
        </dl>
      </section>
    </div>
  );
}
