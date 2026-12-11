"use client";

import { Handshake, Phone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ItemList } from "@/components/catalog/item-row";
import { Chip } from "@/components/ui/field";
import { nicheById } from "@/config/niches";
import { needs } from "@/data/needs";
import { supportChannels } from "@/data/support-channels";
import { useProfile } from "@/hooks/use-app";
import { visibleItems } from "@/lib/catalog";
import { visiblePartners } from "@/lib/partners";

/** Rede de apoio: da situação ao telefone e ao conteúdo certo, em um toque. A escolha não é salva. */
export function NeedFinder() {
  const profile = useProfile();
  const [id, setId] = useState("");
  const need = needs.find((n) => n.id === id);
  // Mantém a ordem definida na situação: o primeiro é o mais direto.
  const visible = visibleItems(profile);
  const items = need?.itemIds.flatMap((itemId) => visible.find((i) => i.id === itemId) ?? []) ?? [];
  const phones = need?.phones.flatMap((number) => supportChannels.find((c) => c.number === number) ?? []) ?? [];

  const partners = visiblePartners(profile);
  const areas = need?.niches?.filter((n) => partners.some((p) => p.niche === n)) ?? [];

  return (
    <section aria-labelledby="precisa">
      <h2 id="precisa" className="title-section">Do que você precisa agora?</h2>
      <p className="mt-1 text-muted">Escolha uma situação. Sua escolha não fica registrada.</p>
      <div role="group" aria-labelledby="precisa" className="mt-4 flex flex-wrap gap-2">
        {needs.filter((n) => n.audiences.includes(profile.ageGroup)).map((n) => <Chip key={n.id} active={n.id === id} onClick={() => setId(n.id === id ? "" : n.id)}>{n.label}</Chip>)}
      </div>
      <div aria-live="polite">
        {need && (
          <div key={need.id} className="mt-5 grid animate-enter gap-x-10 gap-y-6 rounded-panel bg-surface p-5 sm:p-7 lg:grid-cols-2">
            <div>
              <h3 className="sr-only">Orientação</h3>
              <p className="text-lg">{need.advice}</p>
              {phones.length > 0 && (
                <ul className="mt-5 space-y-2">
                  {phones.map((c) => (
                    <li key={c.number}>
                      <a href={`tel:${c.number}`} className="flex min-h-14 items-center gap-3 rounded-control bg-support-dark px-4 py-2 text-surface hover:bg-primary">
                        <Phone aria-hidden className="size-5 shrink-0 text-accent" />
                        <span><span className="block font-bold">Ligar {c.number}</span><span className="text-sm text-surface/85">{c.name}</span></span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              {areas.length > 0 && (
                <div className="mt-5">
                  <h3 className="font-bold">Falar com um parceiro</h3>
                  <ul className="mt-1">
                    {areas.map((n) => <li key={n}><Link href={`/apoios?area=${n}`} className="flex min-h-11 items-center gap-2.5 font-semibold text-secondary underline-offset-4 hover:underline"><Handshake aria-hidden className="size-5 shrink-0" />{nicheById[n].label}</Link></li>)}
                  </ul>
                </div>
              )}
            </div>
            <div><h3 className="font-bold">Para continuar</h3><ItemList items={items} /></div>
          </div>
        )}
      </div>
    </section>
  );
}
