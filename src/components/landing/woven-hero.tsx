import { Pattern } from "@/components/ui/pattern";
import { cn } from "@/lib/cn";
import type { PillarId } from "@/types";

interface Block { grow: number; bg: string; pillar?: PillarId; ink?: string }

/** Tiras tecidas lado a lado: cada uma é um pilar, e juntas formam um só pano. */
const strips: { offset: string; blocks: Block[] }[] = [
  { offset: "mt-[14%]", blocks: [
    { grow: 5, bg: "bg-secondary", pillar: "educacao", ink: "text-background" },
    { grow: 1, bg: "bg-accent" },
    { grow: 3, bg: "bg-secondary-dark" },
    { grow: 4, bg: "bg-primary", pillar: "educacao", ink: "text-secondary" },
  ] },
  { offset: "mb-[10%]", blocks: [
    { grow: 2, bg: "bg-primary" },
    { grow: 6, bg: "bg-accent", pillar: "oportunidades", ink: "text-primary" },
    { grow: 1, bg: "bg-secondary" },
    { grow: 3, bg: "bg-accent" },
  ] },
  { offset: "mt-[6%]", blocks: [
    { grow: 3, bg: "bg-support-dark" },
    { grow: 1, bg: "bg-background" },
    { grow: 6, bg: "bg-support", pillar: "rede-de-apoio", ink: "text-background" },
    { grow: 2, bg: "bg-accent" },
  ] },
  { offset: "mb-[18%]", blocks: [
    { grow: 6, bg: "bg-primary", pillar: "comunidade", ink: "text-accent" },
    { grow: 1, bg: "bg-secondary" },
    { grow: 3, bg: "bg-primary", pillar: "comunidade", ink: "text-background" },
    { grow: 2, bg: "bg-support" },
  ] },
];

export function WovenHero({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("grid grid-cols-4", className)}>
      {strips.map((strip, i) => (
        <div key={i} className={cn("flex animate-unroll flex-col", strip.offset)} style={{ animationDelay: `${i * 110}ms` }}>
          {strip.blocks.map((b, j) => (
            <div key={j} className={cn("relative min-h-0 basis-0 overflow-hidden", b.bg, b.ink)} style={{ flexGrow: b.grow }}>
              {b.pillar && <div className="absolute inset-0"><Pattern pillar={b.pillar} size={44} /></div>}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
