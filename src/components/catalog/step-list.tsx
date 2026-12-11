"use client";

import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/display";
import { useToast } from "@/components/ui/toast";
import { useApp } from "@/hooks/use-app";
import { cn } from "@/lib/cn";
import type { CatalogItem } from "@/types";
import { QuizCard } from "./quiz";

/** Etapas em ordem. Dá para ler todas, mas a conclusão segue uma por vez. */
export function StepList({ item }: { item: CatalogItem }) {
  const { journey, startJourney, setStepsDone, leaveJourney } = useApp();
  const toast = useToast();
  const entry = journey.find((j) => j.itemId === item.id);
  const total = item.steps.length;
  const done = Math.min(entry?.done ?? 0, total);
  const [open, setOpen] = useState(done);
  const [solved, setSolved] = useState<number[]>([]);

  const complete = () => {
    startJourney(item.id);
    setStepsDone(item.id, done + 1);
    setOpen(done + 1);
    toast(done + 1 === total ? "Tudo concluído. Parabéns!" : "Etapa concluída.");
  };
  const undo = () => {
    setStepsDone(item.id, done - 1);
    setSolved((s) => s.filter((i) => i !== done - 1));
    setOpen(done - 1);
  };

  return (
    <section aria-labelledby="etapas">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="etapas" className="title-section">Passo a passo</h2>
        <p className="text-sm font-medium text-muted">{done === total ? "Tudo concluído" : `${done} de ${total} concluídas`}</p>
      </div>
      <Progress value={done} max={total} label={`Progresso em ${item.title}`} />
      <ol className="mt-4 overflow-hidden rounded-panel bg-surface">
        {item.steps.map((step, i) => {
          const finished = i < done;
          const expanded = open === i;
          const locked = !!step.quiz && !solved.includes(i);
          return (
            <li key={step.title} className="border-t border-line first:border-t-0">
              <h3>
                <button type="button" aria-expanded={expanded} aria-controls={`etapa-${i}`} onClick={() => setOpen(expanded ? -1 : i)} className="flex w-full items-center gap-3 px-4 py-4 text-left font-bold hover:bg-primary/4 focus-visible:-outline-offset-3 sm:px-5">
                  <span aria-hidden className={cn("grid size-8 shrink-0 place-items-center rounded-full text-sm", finished ? "bg-support-dark text-surface" : i === done ? "bg-secondary text-surface" : "bg-sunken")}>{finished ? <Check className="size-4" strokeWidth={3} /> : i + 1}</span>
                  <span className="flex-1">{step.title}{finished && <span className="sr-only"> (concluída)</span>}</span>
                  <ChevronDown aria-hidden className={cn("size-5 shrink-0 text-muted transition-transform", expanded && "rotate-180")} />
                </button>
              </h3>
              <div id={`etapa-${i}`} hidden={!expanded} className="px-4 pb-5 sm:pr-5 sm:pl-16">
                <p className="max-w-prose text-lg">{step.text}</p>
                {/* A chave limpa a resposta quando a etapa é desfeita. */}
                {step.quiz && <QuizCard key={String(finished)} quiz={step.quiz} solved={finished} onSolve={() => setSolved((s) => [...s, i])} />}
                {i === done && (
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Button onClick={complete} disabled={locked}>Concluir etapa {i + 1}</Button>
                    {locked && <span className="text-sm text-muted">Acerte a pergunta para concluir.</span>}
                  </div>
                )}
                {i > done && <p className="mt-4 text-sm text-muted">Conclua a etapa {done + 1} antes desta.</p>}
              </div>
            </li>
          );
        })}
      </ol>
      {entry && (
        <div className="mt-3">
          {done > 0
            ? <Button variant="ghost" size="sm" onClick={undo}>Desfazer última etapa</Button>
            : <Button variant="ghost" size="sm" onClick={() => { leaveJourney(item.id); toast("Removido da sua jornada."); }}>Remover da jornada</Button>}
        </div>
      )}
    </section>
  );
}
