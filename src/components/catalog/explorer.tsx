"use client";

import { Handshake } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DemoTag, EmptyState, PageHeader } from "@/components/ui/display";
import { Chip, Input, Select } from "@/components/ui/field";
import { interestsFor } from "@/config/audience";
import { pillars } from "@/config/pillars";
import { useProfile } from "@/hooks/use-app";
import { searchItems, visibleItems } from "@/lib/catalog";
import { searchPartners, visiblePartners } from "@/lib/partners";
import { ItemList } from "./item-row";

/** A URL define os filtros iniciais; a chave remonta a tela quando a busca do topo muda. */
export function Explorer() {
  const params = useSearchParams();
  return <Results key={params.toString()} q={params.get("q") ?? ""} topic={params.get("interesse") ?? ""} />;
}

function Results({ q, topic }: { q: string; topic: string }) {
  const profile = useProfile();
  const [query, setQuery] = useState(q);
  const [interest, setInterest] = useState(topic);
  const [pillar, setPillar] = useState("");

  const items = searchItems(visibleItems(profile), query).filter(
    (i) => (!pillar || i.pillar === pillar) && (!interest || i.interests.some((x) => x === interest)),
  );
  const helpers = query.trim().length > 1 ? searchPartners(visiblePartners(profile), query).length : 0;
  const reset = () => { setQuery(""); setInterest(""); setPillar(""); };

  return (
    <div className="space-y-8">
      <PageHeader title="Explorar" description="Tudo o que combina com a sua fase da vida, em um só lugar."><DemoTag /></PageHeader>
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
          <Input label="O que você procura?" type="search" placeholder="Ex.: currículo, saúde, biblioteca" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Select label="Interesse" placeholder="Todos" options={interestsFor(profile.ageGroup).map((i) => ({ value: i.id, label: i.label }))} value={interest} onChange={(e) => setInterest(e.target.value)} />
        </div>
        <div role="group" aria-label="Filtrar por área" className="flex flex-wrap gap-2">
          <Chip active={!pillar} onClick={() => setPillar("")}>Todas as áreas</Chip>
          {pillars.map((p) => <Chip key={p.id} active={pillar === p.id} onClick={() => setPillar(p.id)}>{p.label}</Chip>)}
        </div>
      </div>
      <section aria-label="Resultados">
        <p role="status" className="mb-2 text-muted">{items.length === 1 ? "1 resultado" : `${items.length} resultados`}</p>
        {helpers > 0 && (
          <Link href={`/apoios?q=${encodeURIComponent(query.trim())}`} className="mb-4 flex min-h-14 items-center gap-3 rounded-control bg-support-dark px-4 py-3 font-semibold text-surface hover:bg-primary">
            <Handshake aria-hidden className="size-5 shrink-0 text-accent" />{helpers === 1 ? "1 parceiro em Apoios também pode ajudar" : `${helpers} parceiros em Apoios também podem ajudar`}
          </Link>
        )}
        {items.length ? <ItemList items={items} /> : (
          <EmptyState title="Nenhum resultado com esses filtros" text="Remova um filtro ou tente uma palavra mais ampla."><Button variant="secondary" onClick={reset}>Limpar filtros</Button></EmptyState>
        )}
      </section>
    </div>
  );
}
