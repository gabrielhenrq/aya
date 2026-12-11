"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { SupportButton, SupportMeter } from "@/components/catalog/support-panel";
import { Button } from "@/components/ui/button";
import { DemoTag } from "@/components/ui/display";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { useApp, useProfile } from "@/hooks/use-app";
import { itemHref, visibleItems } from "@/lib/catalog";
import { formatDay } from "@/lib/dates";
import { DemandForm } from "./demand-form";

/** Comunidade: apoiar pedidos do bairro e registrar os próprios. */
export function Demands() {
  const profile = useProfile();
  const { demands, removeDemand } = useApp();
  const toast = useToast();
  const [creating, setCreating] = useState(false);
  const items = visibleItems(profile).filter((i) => i.support);
  if (!items.length) return null;

  return (
    <section aria-labelledby="demandas">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 id="demandas" className="title-section">O que o bairro está pedindo</h2>
        <Button size="sm" variant="dark" onClick={() => setCreating(true)}><Plus aria-hidden className="size-4" />Registrar demanda</Button>
      </div>

      {demands.length > 0 && (
        <div className="mb-6 rounded-panel bg-sunken p-5 sm:p-6">
          <h3 className="font-bold">Registradas por você</h3>
          <ul className="mt-2 divide-y divide-primary/15">
            {demands.map((d) => (
              <li key={d.id} className="flex flex-wrap items-start justify-between gap-3 py-3">
                <div className="min-w-0 flex-1 basis-64 break-words">
                  <p className="font-semibold">{d.title}</p>
                  <p>{d.description}</p>
                  <p className="text-sm text-muted">{d.category}, {d.place}. Em {formatDay(d.createdAt)}. Visível só neste navegador.</p>
                </div>
                <Button size="sm" variant="ghost" onClick={() => { removeDemand(d.id); toast("Demanda removida."); }}>Remover<span className="sr-only"> {d.title}</span></Button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ul className="grid gap-5 md:grid-cols-2">
        {items.map((item) => item.support && (
          <li key={item.id} className="flex flex-col gap-4 rounded-panel bg-surface p-5 sm:p-6">
            <div className="flex-1">
              <h3 className="text-lg font-bold"><Link href={itemHref(item)} className="underline-offset-4 hover:underline">{item.title}</Link></h3>
              <p className="mt-1 text-muted">{item.summary}</p>
              <p className="mt-1 text-sm">Última fase concluída: {item.support.timeline.findLast((t) => t.done)?.title.toLowerCase()}</p>
            </div>
            <SupportMeter item={item} support={item.support} />
            <SupportButton item={item} size="sm" className="self-start" />
          </li>
        ))}
      </ul>
      <p className="mt-3"><DemoTag>Demandas e números de demonstração</DemoTag></p>

      <Modal open={creating} onClose={() => setCreating(false)} title="Registrar uma demanda do bairro">
        {creating && <DemandForm onDone={() => setCreating(false)} />}
      </Modal>
    </section>
  );
}
