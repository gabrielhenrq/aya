"use client";

import { Check, Play } from "lucide-react";
import Link from "next/link";
import { useApp, useProfile } from "@/hooks/use-app";
import { itemHref } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { missionsFor, nextMission, progressOf } from "@/lib/kids";
import type { CatalogItem } from "@/types";
import { Art, ink } from "./art";
import { Kofa } from "./kofa";
import { Scene } from "./scene";
import { kidsButton } from "./ui";

/** Início da criança: uma missão sugerida e a trilha com todas. */
export function KidsHome() {
  const profile = useProfile();
  const { journey } = useApp();
  const missions = missionsFor(profile);
  const next = nextMission(profile, journey);
  const started = next && progressOf(next, journey).done > 0;

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10"><Scene /></div>
        <div className="mx-auto flex max-w-5xl flex-col gap-5 px-5 pt-6 pb-16 sm:px-8 md:flex-row md:items-end md:gap-8 md:pt-10 md:pb-20">
          <Kofa mood={next ? "happy" : "party"} className="order-last -mb-6 w-32 animate-bob self-center md:order-none md:mb-0 md:w-56" />
          <div className="relative rounded-panel bg-surface p-5 sm:p-7 md:mb-12 md:max-w-xl">
            <span aria-hidden className="absolute -bottom-2.5 left-1/2 size-7 rotate-45 rounded-sm bg-surface md:bottom-12 md:-left-3" />
            <h1 className="relative font-display text-3xl leading-tight font-semibold break-words sm:text-5xl">Oi, {profile.name}!</h1>
            {next ? (
              <>
                <p className="relative mt-1 text-xl sm:text-2xl">{started ? "Vamos terminar esta missão?" : "Vamos começar esta missão?"}</p>
                <div className="relative mt-4 flex items-center gap-4">
                  <Art id={next.id} className="w-20 shrink-0 rounded-3xl sm:w-28" />
                  <p className="text-xl leading-tight font-semibold sm:text-2xl">{next.title}</p>
                </div>
                <Link href={itemHref(next)} className={kidsButton("main", "relative mt-5 w-full")}><Play aria-hidden className="size-7 fill-current" />{started ? "Continuar" : "Começar"}</Link>
              </>
            ) : (
              <>
                <p className="relative mt-1 text-xl sm:text-2xl">Você terminou todas as missões. Que orgulho!</p>
                <Link href="/figurinhas" className={kidsButton("sun", "relative mt-5 w-full")}>Ver minhas figurinhas</Link>
              </>
            )}
          </div>
        </div>
      </section>
      <section aria-labelledby="trilha" className="flex-1 bg-[#c9e8b4] px-5 pt-2 pb-16">
        <h2 id="trilha" className="text-center font-display text-3xl font-semibold sm:text-4xl">Todas as missões</h2>
        <Trail missions={missions} currentId={next?.id} />
      </section>
    </>
  );
}

const LEFT = 23;

/** Caminho em curvas, alternando os lados. O desenho acompanha a quantidade de missões. */
function Trail({ missions, currentId }: { missions: CatalogItem[]; currentId?: string }) {
  const { journey } = useApp();
  const x = (i: number) => (i % 2 ? 100 - LEFT : LEFT);
  const path = missions.reduce((d, _, i) => (i ? `${d} C${x(i - 1)},${i * 100} ${x(i)},${i * 100} ${x(i)},${i * 100 + 50}` : `M${x(0)},50`), "");

  return (
    <ol className="relative mx-auto max-w-2xl">
      <svg aria-hidden viewBox={`0 0 100 ${missions.length * 100}`} preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none" strokeLinecap="round">
        <path d={path} stroke="#e9cf95" strokeWidth="38" vectorEffect="non-scaling-stroke" />
        <path d={path} stroke={ink.white} strokeWidth="5" strokeDasharray="2 18" vectorEffect="non-scaling-stroke" />
      </svg>
      {missions.map((item, i) => {
        const { done, finished } = progressOf(item, journey);
        const left = item.steps.length - done;
        const current = item.id === currentId;
        const right = i % 2 === 1;
        return (
          <li key={item.id} className={cn("group relative grid h-52 items-center sm:h-60", right ? "grid-cols-[1fr_46%]" : "grid-cols-[46%_1fr]")}>
            <span aria-hidden className={cn("relative justify-self-center", right && "order-last")}>
              <span className={cn("block overflow-hidden rounded-full border-[6px] shadow-[0_6px_0_rgb(59_35_64/0.2)] transition-transform group-hover:scale-105", finished ? "border-support-dark" : current ? "animate-bob border-secondary" : "border-surface")}>
                <Art id={item.id} className="size-26 sm:size-36" />
              </span>
              {finished && <span className="absolute -right-1 -bottom-1 grid size-11 place-items-center rounded-full border-4 border-surface bg-support-dark text-surface"><Check className="size-6" strokeWidth={4} /></span>}
            </span>
            <div className={cn("min-w-0", right && "text-right")}>
              <div className="inline-block rounded-2xl bg-surface px-4 py-3 text-left">
                <h3 className="text-lg leading-tight font-semibold sm:text-2xl"><Link href={itemHref(item)} className="after:absolute after:inset-0 after:rounded-panel">{item.title}</Link></h3>
                <p className={cn("mt-0.5 text-base font-medium sm:text-lg", finished ? "text-support-dark" : done ? "text-secondary" : "text-muted")}>{finished ? "Feita!" : done ? (left === 1 ? "Falta 1 passo" : `Faltam ${left} passos`) : `${left} passos`}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
