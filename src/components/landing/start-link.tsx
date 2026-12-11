"use client";

import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { useApp } from "@/hooks/use-app";

/** Quem já tem perfil volta direto para o painel. */
export function StartLink({ label = "Começar minha jornada", ...style }: { label?: string } & Parameters<typeof buttonClass>[0]) {
  const { profile } = useApp();
  return (
    <Link href={profile ? "/inicio" : "/comecar"} className={buttonClass(style)}>
      {profile ? "Ir para meu painel" : label}
    </Link>
  );
}
