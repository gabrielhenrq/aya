"use client";

import { CalendarDays, Check, MapPin, Video, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { nicheById } from "@/config/niches";
import { useApp } from "@/hooks/use-app";
import { cn } from "@/lib/cn";
import { formatSession, nextSessions } from "@/lib/dates";
import { partnerHref } from "@/lib/partners";
import type { Partner, PartnerMode, PartnerType } from "@/types";

/** Pessoa tem retrato redondo; empresa e coletivo, quadrado. */
export function PartnerAvatar({ name, type, large }: { name: string; type: PartnerType; large?: boolean }) {
  const words = name.split(/\s+/).filter((w) => w.length > 2 || /^[A-Z]/.test(w));
  const person = type === "profissional";
  return (
    <span aria-hidden className={cn(
      "grid shrink-0 place-items-center font-display font-bold",
      large ? "size-20 bg-surface text-2xl text-primary sm:size-28 sm:text-4xl" : cn("size-14 text-lg", person ? "bg-primary text-accent" : "bg-accent text-primary"),
      person ? "rounded-full" : "rounded-control",
    )}>
      {words.slice(0, 2).map((w) => w[0]).join("").toUpperCase()}
    </span>
  );
}

export const modesLabel = (modes: PartnerMode[]) => modes.map((m, i) => (i ? m.toLowerCase() : m)).join(" ou ");

export const priceLabel = (p: Partner) => p.price ?? (nicheById[p.niche].regulated ? "Condições combinadas na primeira conversa" : undefined);

export function PartnerCard({ partner }: { partner: Partner }) {
  const { requests } = useApp();
  const [next] = useState(() => nextSessions(partner)[0]);
  const booked = requests.find((r) => r.itemId === partner.id);
  const facts: [LucideIcon, string | undefined][] = [
    [partner.modes[0] === "Presencial" ? MapPin : Video, modesLabel(partner.modes) + (partner.place ? `. ${partner.place}` : "")],
    [CalendarDays, booked ? undefined : next && `Próximo horário: ${formatSession(next)}`],
  ];
  return (
    <li className="group relative flex flex-col rounded-panel bg-surface p-5 transition-shadow hover:shadow-float sm:p-6">
      <div className="flex items-center gap-4">
        <PartnerAvatar name={partner.title} type={partner.type} />
        <div className="min-w-0">
          <h3 className="text-lg leading-snug font-bold"><Link href={partnerHref(partner)} className="underline-offset-4 group-hover:underline after:absolute after:inset-0 after:rounded-panel">{partner.title}</Link></h3>
          <p className="text-secondary">{partner.role}</p>
        </div>
      </div>
      <p className="mt-4">{partner.summary}</p>
      <div className="mt-4 space-y-1.5 text-sm text-muted">
        {facts.map(([Icon, text]) => text && <p key={text} className="flex gap-2"><Icon aria-hidden className="mt-0.5 size-4 shrink-0" />{text}</p>)}
      </div>
      <p className="mt-auto pt-4 text-sm font-semibold">
        {booked ? <span className="flex items-center gap-1.5 text-support-dark"><Check aria-hidden className="size-4" strokeWidth={3} />Conversa marcada{booked.slot && `: ${formatSession(booked.slot)}`}</span> : priceLabel(partner)}
      </p>
    </li>
  );
}

export function PartnerGrid({ partners, className }: { partners: Partner[]; className?: string }) {
  return <ul className={cn("grid gap-4 md:grid-cols-2", className)}>{partners.map((p) => <PartnerCard key={p.id} partner={p} />)}</ul>;
}
