import { cn } from "@/lib/cn";
import { ink } from "./art";

/**
 * Kofa, o mascote: um passarinho inspirado em Sankofa, o símbolo adinkra de quem
 * aprende com o passado. `party` comemora e `care` acolhe.
 */
export function Kofa({ mood = "happy", className }: { mood?: "happy" | "party" | "care"; className?: string }) {
  const party = mood === "party";
  return (
    <svg aria-hidden viewBox="0 0 160 170" className={cn("block overflow-visible", className)}>
      {/* Cauda e crista, nas cores dos quatro pilares */}
      <g strokeLinecap="round" strokeWidth="13" fill="none">
        <path d="M44 118Q18 116 10 94" stroke={ink.leaf} /><path d="M42 126Q16 132 2 116" stroke={ink.sun} /><path d="M46 134Q26 148 8 140" stroke={ink.berry} />
      </g>
      <g strokeLinecap="round" strokeWidth="9" fill="none">
        <path d="M76 30Q66 18 70 6" stroke={ink.leaf} /><path d="M84 28V4" stroke={ink.sun} /><path d="M92 30q10-12 8-24" stroke={ink.berry} />
      </g>
      {/* Pernas */}
      <path d="M70 144v16m-8 4 8-4 8 4M98 144v16m-8 4 8-4 8 4" fill="none" stroke={ink.line} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Corpo */}
      <path d="M84 24c32 0 48 26 48 60 0 38-18 64-48 64s-50-24-50-62c0-34 18-62 50-62Z" fill={ink.coral} />
      <path d="M84 92c22 0 34 10 34 26 0 18-14 30-34 30s-36-12-36-30c0-16 14-26 36-26Z" fill={ink.cream} />
      <path d="m60 116 8-9 8 9 8-9 8 9 8-9 8 9M64 130l7-8 7 8 6-8 7 8 7-8 6 8" fill="none" stroke={ink.sun} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
      {/* Asas */}
      <g fill="#b93c28">
        {party ? <><path d="M38 92C14 80 8 56 16 40c18 6 32 24 32 44Z" /><path d="M130 92c24-12 30-36 22-52-18 6-32 24-32 44Z" /></>
          : <><path d="M38 80c-12 16-12 38 2 50 14-8 18-30 10-48Z" /><path d="M130 80c12 16 12 38-2 50-14-8-18-30-10-48Z" /></>}
      </g>
      {/* Rosto */}
      <circle cx="66" cy="66" r="16" fill={ink.white} /><circle cx="102" cy="66" r="16" fill={ink.white} />
      {party ? (
        <path d="M57 69q9-11 18 0M93 69q9-11 18 0" fill="none" stroke={ink.line} strokeWidth="5" strokeLinecap="round" />
      ) : (
        <g fill={ink.line} className="origin-center animate-[blink_4.5s_infinite] [transform-box:fill-box]"><circle cx="69" cy="68" r="8" /><circle cx="99" cy="68" r="8" /><circle cx="72" cy="65" r="2.6" fill={ink.white} /><circle cx="102" cy="65" r="2.6" fill={ink.white} /></g>
      )}
      {mood === "care" && <path d="m54 46 14-5M114 46l-14-5" stroke={ink.line} strokeWidth="4.5" strokeLinecap="round" />}
      <path d="M74 78h20l-10 15Z" fill={ink.sun} stroke={ink.sun} strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}
