"use client";

import { LayoutGrid, Search } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button, buttonClass } from "@/components/ui/button";
import { DemoTag, EmptyState, PageHeader } from "@/components/ui/display";
import { Chip } from "@/components/ui/field";
import { nicheById, niches } from "@/config/niches";
import { useApp, useProfile } from "@/hooks/use-app";
import { cn } from "@/lib/cn";
import { searchPartners, visiblePartners } from "@/lib/partners";
import type { NicheId, PartnerMode } from "@/types";
import { ApplicationCard } from "./application-card";
import { PartnerGrid } from "./partner-card";
import { PublicPath } from "./public-path";

/** A URL define área e busca iniciais; a chave remonta a tela quando um link muda os dois. */
export function Directory() {
  const params = useSearchParams();
  const area = params.get("area") ?? "";
  return <Results key={params.toString()} q={params.get("q") ?? ""} area={area in nicheById ? (area as NicheId) : ""} />;
}

const PAGE = 8;
const examples = ["Fui demitida", "Dívida", "Entrevista", "Ansiedade", "Vazamento"];

function Results({ q, area }: { q: string; area: NicheId | "" }) {
  const profile = useProfile();
  const { partnerApplication } = useApp();
  const [query, setQuery] = useState(q);
  const [niche, setNiche] = useState(area);
  const [mode, setMode] = useState<PartnerMode | "">("");
  const [free, setFree] = useState(false);
  const [limit, setLimit] = useState(PAGE);

  const all = visiblePartners(profile);
  const found = searchPartners(all, query, true);
  const shown = found.filter((p) => (!niche || p.niche === niche) && (!mode || p.modes.includes(mode)) && (!free || p.free));
  const regulated = !!niche && nicheById[niche].regulated;
  const tiles = [{ id: "" as const, label: "Todas as áreas", icon: LayoutGrid }, ...niches.filter((n) => all.some((p) => p.niche === n.id))];
  const reset = () => { setQuery(""); setNiche(""); setMode(""); setFree(false); };

  return (
    <div className="space-y-10">
      <PageHeader title="Apoios" description="Profissionais, empresas e coletivos que reservam parte da agenda para atender a comunidade."><DemoTag>Parceiros fictícios</DemoTag></PageHeader>

      <section aria-label="Encontrar apoio" className="space-y-6">
        <div className="rounded-panel bg-support-dark p-5 text-surface sm:p-8">
          <label htmlFor="apoio-busca" className="title-section block">Com o que você precisa de ajuda?</label>
          <div className="relative mt-3">
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" />
            <input id="apoio-busca" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Escreva do seu jeito"
              className="min-h-14 w-full rounded-control bg-surface pr-4 pl-12 text-lg text-primary placeholder:text-muted focus-visible:outline-accent" />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-surface/85">Por exemplo</span>
            {examples.map((e) => <button key={e} type="button" onClick={() => { setQuery(e); setNiche(""); }} className="min-h-11 font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-accent">{e}</button>)}
          </div>
        </div>

        <div role="group" aria-label="Escolher a área" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {tiles.map(({ id, label, icon: Icon }) => {
            const active = niche === id;
            return (
              <button key={id} type="button" aria-pressed={active} onClick={() => { setNiche(id); if (id && nicheById[id].regulated) setFree(false); }}
                className={cn("flex min-h-14 items-center gap-2 rounded-control border px-2.5 py-2 text-left text-[0.9375rem] leading-tight sm:gap-2.5 sm:px-4 sm:text-base font-semibold transition-colors", active ? "border-primary bg-primary text-surface" : "border-line bg-surface hover:border-primary/60")}>
                <Icon aria-hidden className={cn("size-5 shrink-0", active ? "text-accent" : "text-secondary")} /><span className="min-w-0 hyphens-auto">{label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-label="Parceiros" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="font-semibold">{shown.length === 1 ? "1 parceiro" : `${shown.length} parceiros`}{niche && ` em ${nicheById[niche].label}`}</p>
          <div role="group" aria-label="Filtrar atendimento" className="flex flex-wrap gap-2">
            {(["Online", "Presencial"] as const).map((m) => <Chip key={m} active={mode === m} onClick={() => setMode(mode === m ? "" : m)}>{m}</Chip>)}
            {!regulated && <Chip active={free} onClick={() => setFree(!free)}>Com opção sem custo</Chip>}
          </div>
        </div>
        {regulated && <p className="text-muted">Nesta área, os perfis não mostram valores. Pergunte na primeira conversa, antes de combinar qualquer coisa.</p>}
        {partnerApplication && <ApplicationCard application={partnerApplication} />}
        {shown.length ? <PartnerGrid partners={shown.slice(0, limit)} /> : (
          <EmptyState title="Ainda não temos alguém para isso" text="Tente uma palavra mais simples, como “dívida” ou “trabalho”, ou veja todas as áreas.">
            <Button variant="secondary" size="sm" onClick={reset}>Ver todos os parceiros</Button>
          </EmptyState>
        )}
        {shown.length > limit && <Button variant="secondary" className="w-full sm:w-auto" onClick={() => setLimit(limit + PAGE)}>Ver mais parceiros</Button>}
        {niche && <PublicPath niche={niche} />}
      </section>

      <section className="flex flex-wrap items-center justify-between gap-5 border-t-4 border-primary pt-6">
        <div className="max-w-xl">
          <h2 className="title-section">Você atende ou tem uma empresa?</h2>
          <p className="mt-1 text-lg text-muted">Cadastre seu trabalho e escolha quantas horas quer oferecer.</p>
        </div>
        <Link href="/parceiros" className={buttonClass({ variant: "dark" })}>{partnerApplication ? "Ver meu cadastro" : "Quero ser parceiro"}</Link>
      </section>
    </div>
  );
}
