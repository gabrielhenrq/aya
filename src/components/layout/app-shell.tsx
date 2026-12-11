"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { GuardianShell, KidsShell } from "@/components/kids/shell";
import { Skeleton } from "@/components/ui/display";
import { useApp } from "@/hooks/use-app";
import { useHtmlFlag } from "@/hooks/use-html-flag";
import { redirectFor } from "@/lib/kids";
import { Header } from "./header";
import { MobileNav, Sidebar } from "./navigation";

/** Escolhe a moldura pelo perfil: painel completo, modo infantil ou área do adulto responsável. */
export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const { ready, profile, saveFailed } = useApp();
  const child = profile?.ageGroup === "crianca";
  const guardianArea = child && path === "/perfil";
  const redirect = profile ? redirectFor(path, child) : undefined;
  useHtmlFlag("text", "large", !!profile?.largeText);
  useHtmlFlag("mode", "kids", child && !guardianArea);

  // Sem perfil: quem acabou de apagar volta à landing; quem chegou direto vai para o cadastro.
  const hadProfile = useRef(false);
  useEffect(() => {
    if (profile) hadProfile.current = true;
    else if (ready) router.replace(hadProfile.current ? "/" : "/comecar");
    if (redirect) router.replace(redirect);
  }, [ready, profile, redirect, router]);

  if (!ready || !profile || redirect) {
    return (
      <main aria-busy="true" className="mx-auto max-w-6xl space-y-5 p-6">
        <span className="sr-only">Carregando seu painel</span>
        <Skeleton className="h-12 w-2/3" /><Skeleton className="h-56" /><Skeleton className="h-40" />
      </main>
    );
  }

  const content = (
    <>
      {saveFailed && <p role="alert" className="mx-5 mb-4 rounded-control bg-danger px-4 py-3 text-surface sm:mx-8">Não foi possível salvar neste navegador. Suas alterações podem se perder ao fechar a página.</p>}
      {children}
    </>
  );
  if (guardianArea) return <GuardianShell childName={profile.name}>{content}</GuardianShell>;
  if (child) return <KidsShell>{content}</KidsShell>;

  return (
    <>
      <a href="#conteudo" className="sr-only z-50 rounded-control bg-primary p-3 text-surface focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Pular para o conteúdo</a>
      <div className="md:grid md:grid-cols-[5rem_minmax(0,1fr)] lg:grid-cols-[15.5rem_minmax(0,1fr)]">
        <Sidebar />
        <div className="min-w-0 pb-24 md:pb-12">
          <Header />
          <main id="conteudo" className="mx-auto max-w-6xl animate-enter px-5 pt-4 sm:px-8">{content}</main>
        </div>
      </div>
      <MobileNav />
    </>
  );
}
