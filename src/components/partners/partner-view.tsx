"use client";

import Link from "next/link";
import { useState } from "react";
import { ItemList } from "@/components/catalog/item-row";
import { RequestPanel } from "@/components/catalog/request-panel";
import { buttonClass } from "@/components/ui/button";
import { Card, DemoTag, EmptyState, SectionHeader } from "@/components/ui/display";
import { nicheById, partnerTypes } from "@/config/niches";
import { partnerById } from "@/data/partners";
import { useProfile } from "@/hooks/use-app";
import { visibleItems } from "@/lib/catalog";
import { formatSession, nextSessions } from "@/lib/dates";
import { visiblePartners } from "@/lib/partners";
import type { Partner } from "@/types";
import { modesLabel, PartnerAvatar, PartnerGrid, priceLabel } from "./partner-card";
import { PublicPath } from "./public-path";

export function PartnerView({ id }: { id: string }) {
  const profile = useProfile();
  const partner = partnerById.get(id);
  if (!partner || !visiblePartners(profile).includes(partner)) {
    return (
      <EmptyState title="Este parceiro atende outra faixa etária" text="Há outras pessoas e empresas que atendem quem tem a sua idade.">
        <Link href="/apoios" className={buttonClass({ size: "sm" })}>Ver apoios</Link>
      </EmptyState>
    );
  }
  return <Detail key={id} partner={partner} />;
}

function Detail({ partner }: { partner: Partner }) {
  const profile = useProfile();
  const niche = nicheById[partner.niche];
  const [next] = useState(() => nextSessions(partner)[0]);
  const others = visiblePartners(profile).filter((p) => p.niche === partner.niche && p.id !== partner.id);
  const visible = visibleItems(profile);
  const reading = niche.itemIds.flatMap((id) => visible.find((i) => i.id === id) ?? []);
  const facts: [string, string | undefined][] = [
    ["Próximo horário", next && formatSession(next)],
    ["Atendimento", modesLabel(partner.modes)],
    ["Onde", partner.place],
    ["Valor", priceLabel(partner)],
  ];

  return (
    <article className="space-y-10">
      <header className="flex flex-col gap-5 rounded-panel bg-support-dark p-6 text-surface sm:flex-row sm:items-center sm:gap-8 sm:p-9">
        <PartnerAvatar name={partner.title} type={partner.type} large />
        <div className="min-w-0">
          <p className="font-semibold">{partnerTypes[partner.type]} em {niche.label}</p>
          <h1 className="title-page mt-1">{partner.title}</h1>
          <p className="text-lg text-accent">{partner.role}</p>
          <p className="mt-3 max-w-xl text-lg">{partner.summary}</p>
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <aside aria-label="Marcar conversa" className="lg:order-last">
          <Card className="space-y-5 lg:sticky lg:top-24">
            <dl className="divide-y divide-line">
              {facts.map(([term, value]) => value && <div key={term} className="py-2.5 first:pt-0"><dt className="text-sm text-muted">{term}</dt><dd className="font-medium">{value}</dd></div>)}
            </dl>
            <RequestPanel item={partner} action="agendamento" />
          </Card>
        </aside>

        <div className="min-w-0 space-y-10">
          <section>
            <h2 className="title-section">Procure se você pensa assim</h2>
            <ul className="mt-4 space-y-3">{partner.helps.map((h) => <li key={h} className="border-l-4 border-accent pl-4 text-lg font-medium">“{h}”</li>)}</ul>
          </section>
          <section>
            <h2 className="title-section">Como é a primeira conversa</h2>
            <p className="mt-2 max-w-prose text-lg">{partner.first}</p>
          </section>
          {(partner.bring || partner.access) && (
            <div className="grid gap-8 sm:grid-cols-2">
              {partner.bring && <Bullets title="Tenha em mãos" items={partner.bring} />}
              {partner.access && <Bullets title="Acesso e acolhimento" items={partner.access} />}
            </div>
          )}
          <PublicPath niche={partner.niche} />
          <DemoTag>Perfil fictício, criado para a demonstração.</DemoTag>
        </div>
      </div>

      {others.length > 0 && <section><SectionHeader title={`Mais em ${niche.label}`} href={`/apoios?area=${niche.id}`} linkLabel="Ver todos" /><PartnerGrid partners={others} /></section>}
      {reading.length > 0 && <section><SectionHeader title="Para ir se preparando" /><ItemList items={reading} /></section>}
    </article>
  );
}

function Bullets({ title, items }: { title: string; items: string[] }) {
  return <section><h2 className="mb-2 font-display text-lg font-bold">{title}</h2><ul className="list-disc space-y-1.5 pl-5 marker:text-secondary">{items.map((i) => <li key={i}>{i}</li>)}</ul></section>;
}
