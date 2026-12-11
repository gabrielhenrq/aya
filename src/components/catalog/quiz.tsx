"use client";

import { Check, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import type { Quiz } from "@/types";

/** Pergunta rápida: errar não pune, e dá para tentar de novo. */
export function QuizCard({ quiz, solved, onSolve }: { quiz: Quiz; solved: boolean; onSolve(): void }) {
  const [picked, setPicked] = useState<number | null>(solved ? quiz.answer : null);
  const right = picked === quiz.answer;
  return (
    <fieldset className="mt-4 rounded-control bg-sunken p-4">
      <legend className="float-left mb-3 w-full font-bold">{quiz.question}</legend>
      <div className="clear-both space-y-2">
        {quiz.options.map((option, i) => {
          const chosen = picked === i;
          return (
            <button key={option} type="button" aria-pressed={chosen} disabled={right}
              onClick={() => { setPicked(i); if (i === quiz.answer) onSolve(); }}
              className={cn(
                "flex min-h-11 w-full items-center justify-between gap-3 rounded-control border px-4 py-2 text-left transition-colors disabled:cursor-default",
                chosen && right ? "border-support-dark bg-support-dark text-surface" : chosen ? "border-danger bg-surface" : "border-line bg-surface not-disabled:hover:border-primary/60",
              )}>
              {option}
              {chosen && (right ? <Check aria-hidden className="size-5 shrink-0" strokeWidth={3} /> : <X aria-hidden className="size-5 shrink-0 text-danger" />)}
            </button>
          );
        })}
      </div>
      <p role="status" className={cn(picked !== null && "mt-3")}>
        {picked !== null && (right ? <><strong>Isso mesmo.</strong> {quiz.why}</> : <><strong>Ainda não.</strong> Leia de novo e tente outra opção.</>)}
      </p>
    </fieldset>
  );
}
