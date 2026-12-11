"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { Chip } from "@/components/ui/field";
import { ageGroups, audience } from "@/config/audience";

export function Generations() {
  const [group, setGroup] = useState(ageGroups[1]);
  const { landing } = audience[group];
  return (
    <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div>
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Uma plataforma que muda com a sua idade</h2>
        <p className="mt-4 text-lg text-muted">Escolha uma geração e veja o que aparece para ela.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {ageGroups.map((g) => <Chip key={g} active={g === group} onClick={() => setGroup(g)}>{audience[g].label}</Chip>)}
        </div>
      </div>
      <div key={group} aria-live="polite" className="animate-enter border-l-4 border-accent pl-6 sm:pl-10">
        <h3 className="text-2xl font-bold sm:text-3xl">{landing.title}</h3>
        <p className="mt-3 max-w-prose text-lg text-muted">{landing.text}</p>
        <ul className="mt-6 space-y-3 text-lg">
          {landing.points.map((p) => (
            <li key={p} className="flex items-center gap-3"><Check aria-hidden className="size-5 shrink-0 text-secondary" strokeWidth={3} />{p}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
