"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/display";
import { Input } from "@/components/ui/field";
import { useProfile } from "@/hooks/use-app";

/**
 * Pede o PIN do responsável a cada visita. Proteção de protótipo, não substitui autenticação.
 * Com `reason`, aparece dentro de um modal, sem cabeçalho de página.
 */
export function GuardianGate({ children, reason }: { children: ReactNode; reason?: string }) {
  const { guardian } = useProfile();
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [open, setOpen] = useState(!guardian);
  if (open) return children;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (pin === guardian?.pin) return setOpen(true);
    setError("PIN incorreto. Tente de novo.");
    setPin("");
  };
  return (
    <form onSubmit={submit} className="max-w-md space-y-6">
      {reason ? <p className="text-lg text-muted">Chame {guardian?.name} para {reason}.</p> : <PageHeader title="Área do responsável" description={`Chame ${guardian?.name} para alterar ou apagar este perfil.`} />}
      <Input label="PIN do responsável" type="password" inputMode="numeric" maxLength={4} autoComplete="off" value={pin} error={error} onChange={(e) => { setPin(e.target.value.replace(/\D/g, "")); setError(""); }} />
      <Button type="submit" disabled={pin.length < 4}>Entrar</Button>
    </form>
  );
}
