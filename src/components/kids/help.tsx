"use client";

import { ArrowLeft, Phone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { needs } from "@/data/needs";
import { supportChannels } from "@/data/support-channels";
import { itemById } from "@/data/catalog";
import { itemHref } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { toSentences } from "@/lib/kids";
import { Art, KidFace } from "./art";
import { KidsPage } from "./shell";
import { kidsButton, KofaSays, Listen } from "./ui";

const colors: Record<string, string> = { triste: "bg-[#cfe8f7]", machucaram: "bg-[#f7cfc5]", doente: "bg-[#cdebcf]" };

/** Ajuda: a criança aponta um rosto e recebe o que fazer e para quem ligar. A escolha não é salva. */
export function KidsHelp() {
  const [id, setId] = useState("");
  const options = needs.filter((n) => n.audiences.includes("crianca"));
  const need = options.find((n) => n.id === id);

  if (!need) {
    return (
      <KidsPage>
        <KofaSays mood="care" title="O que aconteceu?" text="Toque no desenho que parece com você agora." />
        <ul className="grid gap-6 sm:grid-cols-3">
          {options.map((n) => (
            <li key={n.id}>
              <button type="button" onClick={() => setId(n.id)} className={cn("flex size-full items-center gap-4 rounded-panel p-4 text-left shadow-[0_6px_0_var(--color-line)] transition-transform hover:-translate-y-1 active:translate-y-1 active:shadow-none sm:flex-col sm:p-6 sm:text-center", colors[n.id] ?? "bg-sunken")}>
                <KidFace mood={n.id} className="w-28 shrink-0 sm:w-full sm:max-w-48" />
                <span className="text-xl leading-tight font-semibold sm:text-2xl">{n.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </KidsPage>
    );
  }

  const phones = need.phones.flatMap((number) => supportChannels.find((c) => c.number === number) ?? []);
  const items = need.itemIds.flatMap((itemId) => itemById.get(itemId) ?? []);
  return (
    <KidsPage>
      <button type="button" onClick={() => setId("")} className="inline-flex min-h-12 items-center gap-2 rounded-2xl pr-3 text-lg font-semibold"><ArrowLeft aria-hidden className="size-6" />Voltar</button>
      <div className={cn("!mt-3 grid items-center gap-6 rounded-panel p-5 sm:p-9 md:grid-cols-[1fr_2fr]", colors[need.id] ?? "bg-sunken")}>
        <KidFace mood={need.id} className="mx-auto w-36 md:w-full" />
        <div>
          <h1 className="mb-3 font-display text-3xl leading-tight font-semibold sm:text-4xl">Você não está só.</h1>
          <Listen lines={toSentences(need.advice)} />
        </div>
      </div>
      <section>
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">Se não tiver um adulto por perto, ligue</h2>
        <ul className="mt-4 grid gap-5 sm:grid-cols-2">
          {phones.map((c) => (
            <li key={c.number}>
              <a href={`tel:${c.number}`} className={kidsButton("leaf", "w-full justify-start gap-5 text-left")}>
                <Phone aria-hidden className="size-9 shrink-0 text-accent" />
                <span><span className="block text-4xl">{c.number}</span><span className="block text-lg font-normal">{c.name}</span></span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">Uma missão que pode ajudar</h2>
        <ul className="mt-4 grid gap-5 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.id} className="relative flex items-center gap-4 rounded-panel bg-surface p-4 shadow-[0_6px_0_var(--color-line)]">
              <Art id={item.id} className="w-24 shrink-0 rounded-3xl" />
              <h3 className="text-xl leading-tight font-semibold"><Link href={itemHref(item)} className="after:absolute after:inset-0 after:rounded-panel">{item.title}</Link></h3>
            </li>
          ))}
        </ul>
      </section>
    </KidsPage>
  );
}
