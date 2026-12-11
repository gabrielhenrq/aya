"use client";

import { ArrowLeft, ArrowRight, Check, Play, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useApp, useProfile } from "@/hooks/use-app";
import { itemHref } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { nextMission, progressOf, toSentences } from "@/lib/kids";
import type { CatalogItem, Quiz } from "@/types";
import { Art } from "./art";
import { Kofa } from "./kofa";
import { StickerArt } from "./stickers";
import { KidsPage } from "./shell";
import { Confetti, kidsButton, Listen } from "./ui";

const INTRO = -1;

/** Missão em telas: apresentação, um passo por vez e a figurinha no final. */
export function KidsMission({ item }: { item: CatalogItem }) {
  const { journey, startJourney, setStepsDone } = useApp();
  const { done, finished } = progressOf(item, journey);
  const total = item.steps.length;
  const [at, setAt] = useState(finished ? total : done || INTRO);
  const [won, setWon] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [at]);

  const go = (to: number) => { moved.current = true; setAt(to); };
  const finishStep = () => {
    if (at === done) {
      startJourney(item.id);
      setStepsDone(item.id, done + 1);
      if (done + 1 === total) setWon(true);
    }
    go(at + 1);
  };

  if (at >= total) return <Finished item={item} celebrate={won} heading={heading} onReview={() => { setWon(false); go(0); }} />;

  const step = item.steps[at];
  return (
    <KidsPage>
      <Link href="/inicio" className="inline-flex min-h-12 items-center gap-2 rounded-2xl pr-3 text-lg font-semibold"><ArrowLeft aria-hidden className="size-6" />Todas as missões</Link>
      <div className="!mt-3 grid items-start gap-6 md:grid-cols-[2fr_3fr] md:gap-10">
        <Art id={item.id} className={cn("rounded-panel", at === INTRO ? "mx-auto w-full max-w-40 sm:max-w-64 md:max-w-none" : "hidden w-full md:block")} />
        <div key={at} className="min-w-0 animate-enter">
          {at === INTRO ? (
            <>
              <h1 ref={heading} tabIndex={-1} className="font-display text-3xl leading-tight font-semibold outline-none sm:text-5xl">{item.title}</h1>
              <Listen lines={toSentences(item.summary)} className="mt-3" />
              {item.requirements && (
                <div className="mt-6 rounded-panel bg-sunken p-5">
                  <h2 className="text-xl font-semibold">Separe antes</h2>
                  <ul className="mt-2 space-y-2 text-lg">{item.requirements.map((r) => <li key={r} className="flex gap-3"><Star aria-hidden className="mt-0.5 size-6 shrink-0 fill-accent text-accent" />{r}</li>)}</ul>
                </div>
              )}
              <button type="button" onClick={() => go(0)} className={kidsButton("main", "mt-7 w-full")}><Play aria-hidden className="size-7 fill-current" />Começar</button>
            </>
          ) : (
            <>
              <Steps total={total} at={at} done={done} />
              <h1 ref={heading} tabIndex={-1} className="mt-5 font-display text-3xl leading-tight font-semibold outline-none sm:text-4xl">{step.title}</h1>
              <Listen key={at} lines={toSentences(step.text)} className="mt-3" />
              <StepEnd quiz={step.quiz} already={at < done} last={at === total - 1} onBack={() => go(at === 0 ? INTRO : at - 1)} onDone={finishStep} />
            </>
          )}
        </div>
      </div>
    </KidsPage>
  );
}

function Steps({ total, at, done }: { total: number; at: number; done: number }) {
  return (
    <div className="flex items-center gap-2">
      <p className="sr-only">Passo {at + 1} de {total}</p>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} aria-hidden className={cn("grid size-12 place-items-center rounded-full text-xl font-semibold transition-transform", i < done ? "bg-support-dark text-surface" : i === at ? "bg-secondary text-surface" : "bg-sunken", i === at && "scale-110 ring-4 ring-accent")}>
          {i < done ? <Check className="size-6" strokeWidth={4} /> : i + 1}
        </span>
      ))}
    </div>
  );
}

/** Pergunta, quando houver, e os botões de voltar e concluir. */
function StepEnd({ quiz, already, last, onBack, onDone }: { quiz?: Quiz; already: boolean; last: boolean; onBack(): void; onDone(): void }) {
  const [picked, setPicked] = useState<number | null>(quiz && already ? quiz.answer : null);
  const right = !quiz || picked === quiz.answer;
  return (
    <>
      {quiz && (
        <fieldset className="mt-7 rounded-panel bg-sunken p-5 sm:p-6">
          <legend className="float-left mb-4 w-full text-xl font-semibold sm:text-2xl">{quiz.question}</legend>
          <div className="clear-both grid gap-4">
            {quiz.options.map((option, i) => {
              const chosen = picked === i;
              return (
                <button key={option} type="button" aria-pressed={chosen} disabled={picked === quiz.answer} onClick={() => setPicked(i)}
                  className={kidsButton(chosen && right ? "leaf" : "plain", cn("w-full justify-start text-left text-lg disabled:opacity-100 sm:text-xl", chosen && !right && "animate-shake opacity-60"))}>
                  {chosen && right && <Check aria-hidden className="size-7 shrink-0" strokeWidth={4} />}{option}
                </button>
              );
            })}
          </div>
          <div role="status">
            {picked !== null && (
              <p className="mt-5 flex items-center gap-3 text-lg sm:text-xl"><Kofa mood={right ? "party" : "care"} className="w-14 shrink-0" /><span><strong className="font-semibold">{right ? "Isso!" : "Quase!"}</strong> {right ? quiz.why : "Escolha outra resposta."}</span></p>
            )}
          </div>
        </fieldset>
      )}
      <div className="mt-8 flex gap-4">
        <button type="button" onClick={onBack} aria-label="Voltar um passo" className={kidsButton("plain", "px-5")}><ArrowLeft aria-hidden className="size-7" /></button>
        <button type="button" onClick={onDone} disabled={!right} className={kidsButton("main", "flex-1")}>
          {already ? <>Próximo<ArrowRight aria-hidden className="size-7" /></> : <><Check aria-hidden className="size-7" strokeWidth={4} />{last ? "Terminei!" : "Já fiz!"}</>}
        </button>
      </div>
    </>
  );
}

function Finished({ item, celebrate, heading, onReview }: { item: CatalogItem; celebrate: boolean; heading: React.RefObject<HTMLHeadingElement | null>; onReview(): void }) {
  const profile = useProfile();
  const { journey } = useApp();
  const next = nextMission(profile, journey, item.id);
  return (
    <KidsPage>
      {celebrate && <Confetti />}
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <div className="flex items-end justify-center">
          <Kofa mood="party" className="-mr-5 w-32 animate-bob sm:w-44" />
          <StickerArt id={item.id} className="w-40 animate-pop sm:w-56" />
        </div>
        <h1 ref={heading} tabIndex={-1} className="mt-6 font-display text-4xl leading-tight font-semibold outline-none sm:text-5xl">{celebrate ? "Você conseguiu!" : "Missão feita!"}</h1>
        <p className="mt-2 text-xl sm:text-2xl">{celebrate ? "Você ganhou a figurinha" : "Esta figurinha já é sua:"} <strong className="font-semibold">{item.title}</strong>.</p>
        <div className="mt-8 grid w-full gap-5">
          {next && <Link href={itemHref(next)} className={kidsButton("main")}>Próxima missão<ArrowRight aria-hidden className="size-7" /></Link>}
          <Link href="/figurinhas" className={kidsButton("sun")}>Ver minhas figurinhas</Link>
          <button type="button" onClick={onReview} className={kidsButton("plain")}>Ver os passos de novo</button>
        </div>
      </div>
    </KidsPage>
  );
}
