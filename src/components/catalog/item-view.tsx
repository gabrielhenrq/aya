"use client";

import Link from "next/link";
import { KidsMission } from "@/components/kids/mission";
import { KidsOuting } from "@/components/kids/outings";
import { buttonClass } from "@/components/ui/button";
import { Card, DemoTag, EmptyState, SectionHeader } from "@/components/ui/display";
import { Pattern } from "@/components/ui/pattern";
import { pillarById } from "@/config/pillars";
import { itemById } from "@/data/catalog";
import { useProfile } from "@/hooks/use-app";
import { related, visibleItems } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { closingDay, formatSession, nextSessions } from "@/lib/dates";
import type { CatalogItem } from "@/types";
import { FavoriteButton } from "./favorite-button";
import { ItemList } from "./item-row";
import { RequestPanel } from "./request-panel";
import { StepList } from "./step-list";
import { SupportButton, SupportMeter, SupportTimeline } from "./support-panel";

export function ItemView({ id }: { id: string }) {
  const profile = useProfile();
  const item = itemById.get(id);
  // O limite de idade vale também para quem chega por um link direto.
  if (!item || !visibleItems(profile).includes(item)) {
    return (
      <EmptyState title="Este conteúdo é para outra fase da vida" text="Ele não aparece para a faixa etária deste perfil. Há outras opções feitas para você.">
        <Link href="/explorar" className={buttonClass({ size: "sm" })}>Explorar</Link>
      </EmptyState>
    );
  }
  // A chave reinicia etapas e formulários ao navegar de um item para outro.
  if (profile.ageGroup !== "crianca") return <Detail key={item.id} item={item} />;
  return item.action ? <KidsOuting key={item.id} item={item} action={item.action} /> : <KidsMission key={item.id} item={item} />;
}

function Detail({ item }: { item: CatalogItem }) {
  const profile = useProfile();
  const pillar = pillarById[item.pillar];
  const others = related(item, profile);
  const [next] = nextSessions(item);
  const facts: [string, string | undefined][] = [
    ["Formato", `${item.format}, ${item.effort.toLowerCase()}`],
    ["Valor", item.pay],
    ["Onde", item.place],
    ["Próxima data", next && formatSession(next)],
    ["Vagas", item.spots?.toString()],
    ["Inscrições até", item.closesInDays ? closingDay(item.closesInDays) : undefined],
    [item.pillar === "comunidade" ? "Quem organiza" : "Quem oferece", item.org && `${item.org} (nome fictício)`],
  ];

  return (
    <article className="space-y-10">
      <header className={cn("grid overflow-hidden rounded-panel sm:grid-cols-[1fr_minmax(6rem,22%)]", pillar.panel)}>
        <div className="p-6 sm:p-9">
          <p className="font-semibold">{item.kind}</p>
          <h1 className="title-page mt-1">{item.title}</h1>
          <p className="mt-3 max-w-xl text-lg">{item.summary}</p>
        </div>
        <div aria-hidden className={cn("h-12 sm:h-full", item.pillar === "comunidade" && "text-accent")}><Pattern pillar={item.pillar} size={40} /></div>
      </header>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <aside aria-label="Resumo" className="lg:order-last">
          <Card className="space-y-5 lg:sticky lg:top-24">
            {item.support && <SupportMeter item={item} support={item.support} />}
            <dl className="divide-y divide-line">
              {facts.map(([term, value]) => value && (
                <div key={term} className="py-2.5 first:pt-0"><dt className="text-sm text-muted">{term}</dt><dd className="font-medium">{value}</dd></div>
              ))}
            </dl>
            {item.support && <SupportButton item={item} className="w-full" />}
            {item.action && <RequestPanel item={item} action={item.action} />}
            <div className="-ml-3"><FavoriteButton item={item} withLabel /></div>
          </Card>
        </aside>

        <div className="min-w-0 space-y-10">
          {(item.offers || item.requirements) && (
            <div className="grid gap-8 sm:grid-cols-2">
              {item.offers && <BulletList title="O que você encontra" items={item.offers} />}
              {item.requirements && <BulletList title="Do que você precisa" items={item.requirements} />}
            </div>
          )}
          {item.support && <SupportTimeline support={item.support} />}
          <StepList item={item} />
          <DemoTag>{item.org ? "Exemplo de demonstração. Não é uma oferta real." : "Conteúdo de demonstração. Confirme regras e prazos nos canais oficiais."}</DemoTag>
        </div>
      </div>

      {others.length > 0 && <section><SectionHeader title={`Mais em ${pillar.label}`} href={`/${item.pillar}`} linkLabel="Ver tudo" /><ItemList items={others} /></section>}
    </article>
  );
}

function BulletList({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="mb-2 font-display text-lg font-bold">{title}</h2>
      <ul className="list-disc space-y-1.5 pl-5 marker:text-secondary">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </section>
  );
}
