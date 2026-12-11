import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { PillarId } from "@/types";

/**
 * Cada pilar tem seu próprio tecido, inspirado na tecelagem em tiras:
 * degraus (aprender), setas (avançar), abrigos (apoio) e losangos (encontro).
 */
const motifs: Record<PillarId, ReactNode> = {
  educacao: <path fillRule="evenodd" d="M0 48V36h8V24h8V12h16v12h8v12h8v12H30V32H18v16Z" />,
  oportunidades: <><path d="M0 0l24 24L0 48Z" /><path d="M24 0l24 24-24 24Z" opacity=".45" /></>,
  "rede-de-apoio": (
    <g fill="none" stroke="currentColor" strokeWidth="5">
      <path d="M3 48a21 21 0 0 1 42 0M13 48a11 11 0 0 1 22 0" /><path d="M3 24a21 21 0 0 1 42 0" opacity=".45" />
    </g>
  ),
  comunidade: <path fillRule="evenodd" d="M24 0l24 24-24 24L0 24Zm0 13L13 24l11 11 11-11Z" />,
};

export function Pattern({ pillar, size = 48, className }: { pillar: PillarId; size?: number; className?: string }) {
  const id = useId();
  return (
    <svg aria-hidden className={cn("size-full", className)}>
      <pattern id={id} width="48" height="48" patternUnits="userSpaceOnUse" patternTransform={`scale(${size / 48})`} fill="currentColor">
        {motifs[pillar]}
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
