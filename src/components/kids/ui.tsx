"use client";

import { Square, Volume2 } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { useSpeech } from "@/hooks/use-speech";
import { cn } from "@/lib/cn";
import { ink } from "./art";
import { Kofa } from "./kofa";

const variants = {
  main: "bg-secondary text-surface [--edge:var(--color-secondary-dark)]",
  sun: "bg-accent text-primary [--edge:#c98a0c]",
  leaf: "bg-support-dark text-surface [--edge:#0c4530]",
  plain: "bg-surface text-primary [--edge:var(--color-line)]",
};

/** Botão grande com "borda" embaixo, que afunda ao tocar. */
export const kidsButton = (variant: keyof typeof variants = "main", className?: string) =>
  cn(
    "inline-flex min-h-16 items-center justify-center gap-3 rounded-3xl px-7 py-3 text-center text-xl leading-tight font-semibold shadow-[0_6px_0_var(--edge)] transition-[transform,box-shadow] hover:brightness-105 active:translate-y-1.5 active:shadow-none disabled:opacity-45 sm:text-2xl",
    variants[variant], className,
  );

/** Texto em frases curtas, com leitura em voz alta que destaca a frase lida. */
export function Listen({ lines, className }: { lines: string[]; className?: string }) {
  const { supported, line, speak, stop } = useSpeech();
  const reading = line >= 0;
  return (
    <div className={className}>
      <div className="space-y-2 text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
        {lines.map((text, i) => <p key={i} className={cn("-mx-2 rounded-xl px-2 transition-colors", line === i && "bg-accent")}>{text}</p>)}
      </div>
      {supported && (
        <button type="button" onClick={() => (reading ? stop() : speak(lines))} className={kidsButton("plain", "mt-4 min-h-14 px-5 text-lg sm:text-xl")}>
          {reading ? <Square aria-hidden className="size-6 fill-current" /> : <Volume2 aria-hidden className="size-7 text-secondary" />}{reading ? "Parar" : "Ouvir"}
        </button>
      )}
    </div>
  );
}

/** Kofa com balão de fala, no alto das telas. */
export function KofaSays({ title, text, mood, children }: { title: string; text?: string; mood?: "happy" | "party" | "care"; children?: ReactNode }) {
  return (
    <header className="flex items-end gap-4 sm:gap-7">
      <Kofa mood={mood} className="w-24 shrink-0 animate-bob sm:w-36" />
      <div className="relative mb-4 min-w-0 flex-1 rounded-panel bg-surface p-5 sm:p-7">
        <span aria-hidden className="absolute bottom-8 -left-2.5 size-6 rotate-45 rounded-sm bg-surface" />
        <h1 className="relative font-display text-2xl leading-tight font-semibold sm:text-4xl">{title}</h1>
        {text && <p className="relative mt-1 text-lg text-muted sm:text-xl">{text}</p>}
        {children}
      </div>
    </header>
  );
}

const confettiColors = [ink.coral, ink.sun, ink.leaf, ink.blue, ink.berry];

export function Confetti() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden motion-reduce:hidden">
      {Array.from({ length: 36 }, (_, i) => (
        <span key={i} className={cn("absolute top-0 block animate-confetti opacity-0", i % 3 ? "h-4 w-2.5 rounded-sm" : "size-3.5 rounded-full")}
          style={{ left: `${(i * 37) % 100}%`, background: confettiColors[i % 5], animationDelay: `${(i * 53) % 700}ms`, animationDuration: `${2200 + ((i * 97) % 1200)}ms` } as CSSProperties} />
      ))}
    </div>
  );
}
