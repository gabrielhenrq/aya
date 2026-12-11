"use client";

import { ArrowLeft, Backpack, CalendarDays, Hand, MapPin, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { RequestDialogs, type RequestDialog } from "@/components/catalog/request-dialogs";
import { useApp, useProfile } from "@/hooks/use-app";
import { itemHref } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { closingDay, formatSession, isUpcoming, nextSessions } from "@/lib/dates";
import { outingsFor, toSentences } from "@/lib/kids";
import type { ActionId, CatalogItem } from "@/types";
import { Art } from "./art";
import { Kofa } from "./kofa";
import { KidsPage } from "./shell";
import { kidsButton, KofaSays, Listen } from "./ui";

/** Passeios: tudo o que acontece fora de casa e precisa de um adulto. */
export function Outings() {
  const profile = useProfile();
  const { requests } = useApp();
  return (
    <KidsPage>
      <KofaSays title="Vamos passear?" text="Escolha um e mostre para o seu adulto." />
      <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {outingsFor(profile).map((item) => {
          const [next] = nextSessions(item);
          const going = requests.find((r) => r.itemId === item.id);
          return (
            <li key={item.id} className="group relative overflow-hidden rounded-panel bg-surface shadow-[0_6px_0_var(--color-line)] transition-transform hover:-translate-y-1">
              <div className="overflow-hidden"><Art id={item.id} className="aspect-[4/3] w-full transition-transform group-hover:scale-105" /></div>
              <div className="p-5">
                <h2 className="text-2xl leading-tight font-semibold"><Link href={itemHref(item)} className="after:absolute after:inset-0 after:rounded-panel">{item.title}</Link></h2>
                <p className={cn("mt-1.5 text-lg", going ? "font-semibold text-support-dark" : "text-muted")}>
                  {going ? `Combinado! ${isUpcoming(going.slot) && going.slot ? formatSession(going.slot) : ""}` : next ? formatSession(next) : item.closesInDays ? `Até ${closingDay(item.closesInDays)}` : "Combine o dia com seu adulto"}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </KidsPage>
  );
}

/** Um passeio: quando, onde, como vai ser e o botão que chama o adulto. */
export function KidsOuting({ item, action }: { item: CatalogItem; action: ActionId }) {
  const { requests } = useApp();
  const [dialog, setDialog] = useState<RequestDialog>(null);
  const request = requests.find((r) => r.itemId === item.id);
  const [next] = nextSessions(item);
  const facts: [LucideIcon, string, string | undefined][] = [
    [CalendarDays, "Quando", request?.slot ? formatSession(request.slot) : next ? formatSession(next) : item.closesInDays ? `Até ${closingDay(item.closesInDays)}` : undefined],
    [MapPin, "Onde", item.place],
    [Backpack, "Precisa de", item.requirements?.join(". ") ?? "Um adulto junto com você"],
  ];

  return (
    <KidsPage>
      <Link href="/passeios" className="inline-flex min-h-12 items-center gap-2 rounded-2xl pr-3 text-lg font-semibold"><ArrowLeft aria-hidden className="size-6" />Todos os passeios</Link>
      <div className="!mt-3 grid items-start gap-7 md:grid-cols-[2fr_3fr] md:gap-10">
        <Art id={item.id} className="mx-auto w-full max-w-48 rounded-panel sm:max-w-72 md:max-w-none" />
        <div className="min-w-0">
          <h1 className="font-display text-3xl leading-tight font-semibold sm:text-5xl">{item.title}</h1>
          <Listen lines={toSentences(item.summary)} className="mt-3" />
          <dl className="mt-6 space-y-3">
            {facts.map(([Icon, term, value]) => value && (
              <div key={term} className="flex items-center gap-4">
                <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-2xl bg-accent"><Icon className="size-7" /></span>
                <div><dt className="text-base text-muted">{term}</dt><dd className="text-lg leading-snug font-semibold sm:text-xl">{value}</dd></div>
              </div>
            ))}
          </dl>
          {request ? (
            <div className="mt-7 flex items-center gap-4 rounded-panel bg-support-dark p-5 text-surface">
              <Kofa mood="party" className="w-20 shrink-0" />
              <div>
                <p className="text-2xl font-semibold">Combinado!</p>
                <p className="text-lg">Seu adulto já cuidou de tudo.</p>
                <button type="button" onClick={() => setDialog("cancel")} className="mt-1 min-h-11 text-left text-base underline underline-offset-4">Adulto: cancelar</button>
              </div>
            </div>
          ) : (
            <button type="button" onClick={() => setDialog("form")} className={kidsButton("main", "mt-7 w-full")}><Hand aria-hidden className="size-7" />Eu quero ir! Chamar um adulto</button>
          )}
        </div>
      </div>
      <section>
        <h2 className="font-display text-3xl font-semibold">Como vai ser</h2>
        <ol className="mt-5 grid gap-5 md:grid-cols-3">
          {item.steps.map((step, i) => (
            <li key={step.title} className="rounded-panel bg-sunken p-5">
              <span aria-hidden className="grid size-12 place-items-center rounded-full bg-secondary text-2xl font-semibold text-surface">{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
              <p className="mt-1 text-lg">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <RequestDialogs item={item} action={action} dialog={dialog} onClose={() => setDialog(null)} />
    </KidsPage>
  );
}
