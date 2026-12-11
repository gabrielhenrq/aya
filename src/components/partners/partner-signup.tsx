"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Button, buttonClass } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/display";
import { useApp } from "@/hooks/use-app";
import { ApplicationCard } from "./application-card";
import { PartnerForm } from "./partner-form";

const next = ["A equipe confere documentos e, quando a profissão exige, o registro no conselho", "Uma pessoa liga para alinhar horários e combinados", "O perfil passa a aparecer em Apoios e os pedidos chegam pelo seu contato"];

/** Formulário ou, depois do envio, a situação do cadastro. */
export function PartnerSignup() {
  const { ready, profile, partnerApplication, withdrawPartner } = useApp();
  const heading = useRef<HTMLHeadingElement>(null);
  const had = useRef<boolean | null>(null);
  const has = !!partnerApplication;
  // Leva o foco para o resultado só quando a pessoa acabou de enviar.
  useEffect(() => {
    if (!ready) return;
    if (had.current === false && has) { heading.current?.focus({ preventScroll: true }); heading.current?.scrollIntoView({ block: "center" }); }
    had.current = has;
  }, [ready, has]);

  if (!ready) return <Skeleton className="h-96" />;
  if (!partnerApplication) return <PartnerForm />;
  return (
    <div className="animate-enter space-y-7">
      <h3 ref={heading} tabIndex={-1} className="flex items-center gap-3 font-display text-2xl font-bold outline-none"><span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-support-dark text-surface"><Check className="size-6" strokeWidth={3} /></span>Cadastro recebido</h3>
      <ApplicationCard application={partnerApplication} />
      <div>
        <h4 className="font-bold">O que aconteceria em um cadastro real</h4>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-muted">{next.map((n) => <li key={n}>{n}</li>)}</ol>
      </div>
      <div className="flex flex-wrap gap-3">
        {profile && profile.ageGroup !== "crianca" && <Link href="/apoios" className={buttonClass()}>Ver em Apoios</Link>}
        <Button variant="secondary" onClick={withdrawPartner}>Retirar cadastro</Button>
      </div>
    </div>
  );
}
