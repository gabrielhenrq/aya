"use client";

import { ArrowLeft, LifeBuoy, LockKeyhole, MapPinned, Rocket, Sticker, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Wordmark } from "@/components/ui/wordmark";
import { cn } from "@/lib/cn";
import { kidsSection } from "@/lib/kids";

const nav: { href: string; label: string; icon: LucideIcon; color: string }[] = [
  { href: "/inicio", label: "Missões", icon: Rocket, color: "bg-secondary text-surface" },
  { href: "/passeios", label: "Passeios", icon: MapPinned, color: "bg-accent text-primary" },
  { href: "/figurinhas", label: "Figurinhas", icon: Sticker, color: "bg-[#8a3c84] text-surface" },
  { href: "/ajuda", label: "Ajuda", icon: LifeBuoy, color: "bg-support-dark text-surface" },
];

/** Moldura infantil: quatro botões, sem busca, avisos ou submenus. */
export function KidsShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const section = kidsSection(path);
  return (
    <div className="flex min-h-dvh flex-col pb-28 md:pb-0">
      <a href="#conteudo" className="sr-only z-50 rounded-control bg-primary p-3 text-surface focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Pular para o conteúdo</a>
      <header className="z-30 bg-background md:sticky md:top-0">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link href="/inicio"><Wordmark /></Link>
          <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 z-30 rounded-t-3xl bg-surface px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_0_var(--color-line)] md:static md:rounded-none md:bg-transparent md:p-0 md:shadow-none">
            <ul className="grid grid-cols-4 md:flex md:gap-2">
              {nav.map(({ href, label, icon: Icon, color }) => {
                const active = section === href;
                return (
                  <li key={href} className="min-w-0">
                    <Link href={href} aria-current={active ? "page" : undefined} className={cn("group flex flex-col items-center gap-1 rounded-2xl py-1.5 text-sm font-semibold md:flex-row md:gap-2.5 md:py-1.5 md:pr-4 md:pl-1.5 md:text-lg", active ? "bg-sunken" : "md:hover:bg-sunken/60")}>
                      <span aria-hidden className={cn("grid size-12 place-items-center rounded-2xl transition-transform group-hover:-rotate-6 md:size-11", color, active && "scale-105")}><Icon className="size-7 md:size-6" /></span>
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <Link href="/perfil" className="flex min-h-11 items-center gap-1.5 text-sm text-muted underline-offset-4 hover:underline"><LockKeyhole aria-hidden className="size-4" />Área do adulto</Link>
        </div>
      </header>
      <main id="conteudo" className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}

/** Área do responsável dentro do perfil infantil: visual adulto e um caminho de volta. */
export function GuardianShell({ childName, children }: { childName: string; children: ReactNode }) {
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Wordmark />
          <Link href="/inicio" className="flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline"><ArrowLeft aria-hidden className="size-5" />Voltar para {childName}</Link>
        </div>
      </header>
      <main id="conteudo" className="mx-auto max-w-4xl px-5 py-10 sm:px-8">{children}</main>
    </>
  );
}

/** Largura e respiro comuns às telas internas. */
export const KidsPage = ({ children }: { children: ReactNode }) => <div className="mx-auto w-full max-w-5xl flex-1 animate-enter space-y-9 px-5 pt-4 pb-14 sm:px-8">{children}</div>;
