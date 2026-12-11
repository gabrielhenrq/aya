"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { useApp } from "@/hooks/use-app";
import { cn } from "@/lib/cn";
import type { CatalogItem } from "@/types";

type Support = NonNullable<CatalogItem["support"]>;

export function SupportMeter({ item, support }: { item: CatalogItem; support: Support }) {
  const { supports } = useApp();
  const total = support.base + (supports.includes(item.id) ? 1 : 0);
  return (
    <div>
      <p><span className="font-display text-3xl font-extrabold">{total}</span> <span className="text-muted">{total >= support.goal ? `apoios, meta de ${support.goal} alcançada` : `de ${support.goal} apoios`}</span></p>
      <div role="progressbar" aria-label={`Apoios para ${item.title}`} aria-valuemin={0} aria-valuemax={support.goal} aria-valuenow={Math.min(total, support.goal)} className="mt-2 h-2.5 overflow-hidden rounded-full bg-primary/12">
        <div className="h-full rounded-full bg-secondary transition-[width] duration-500" style={{ width: `${Math.min(100, (total / support.goal) * 100)}%` }} />
      </div>
    </div>
  );
}

export function SupportButton({ item, size, className }: { item: CatalogItem; size?: "sm"; className?: string }) {
  const { supports, toggleSupport } = useApp();
  const toast = useToast();
  const active = supports.includes(item.id);
  return (
    <Button size={size} variant={active ? "secondary" : "primary"} aria-pressed={active} aria-label={`Apoiar ${item.title}`} className={className}
      onClick={() => { toggleSupport(item.id); toast(active ? "Apoio retirado." : "Apoio registrado. Obrigado por somar."); }}>
      {active && <Check aria-hidden className="size-4" strokeWidth={3} />}{active ? "Você apoia" : "Apoiar"}
    </Button>
  );
}

export function SupportTimeline({ support }: { support: Support }) {
  return (
    <section aria-labelledby="andamento">
      <h2 id="andamento" className="title-section mb-4">Andamento do pedido</h2>
      <ol>
        {support.timeline.map((t, i) => (
          <li key={t.title} className="relative flex gap-4 pb-6 last:pb-0">
            {i < support.timeline.length - 1 && <span aria-hidden className={cn("absolute top-7 bottom-0 left-[0.8125rem] w-0.5", support.timeline[i + 1].done ? "bg-support-dark" : "bg-line")} />}
            <span aria-hidden className={cn("grid size-7 shrink-0 place-items-center rounded-full", t.done ? "bg-support-dark text-surface" : "border-2 border-line")}>{t.done && <Check className="size-4" strokeWidth={3} />}</span>
            <div>
              <h3 className="font-bold">{t.title}<span className="sr-only">{t.done ? " (feito)" : " (pendente)"}</span></h3>
              <p className="text-muted">{t.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
