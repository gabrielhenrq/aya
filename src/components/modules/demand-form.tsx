"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { DemoTag } from "@/components/ui/display";
import { Input, Select, Textarea } from "@/components/ui/field";
import { useToast } from "@/components/ui/toast";
import { useApp, useProfile } from "@/hooks/use-app";

const categories = ["Iluminação", "Limpeza e coleta", "Transporte", "Saúde", "Educação", "Segurança", "Cultura e lazer", "Acessibilidade", "Outro assunto"];

export function DemandForm({ onDone }: { onDone(): void }) {
  const { district } = useProfile();
  const { addDemand } = useApp();
  const toast = useToast();
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState({ title: "", category: "", place: district, description: "" });
  const [tried, setTried] = useState(false);
  const errors = {
    title: values.title.trim().length < 5 ? "Dê um título curto ao problema." : undefined,
    category: values.category ? undefined : "Escolha um assunto.",
    place: values.place.trim() ? undefined : "Informe onde acontece.",
    description: values.description.trim().length < 20 ? "Explique em pelo menos uma frase completa." : undefined,
  };
  const field = (key: keyof typeof values) => ({
    value: values[key],
    error: tried ? errors[key] : undefined,
    onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [key]: e.target.value })),
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean)) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    addDemand({ title: values.title.trim(), category: values.category, place: values.place.trim(), description: values.description.trim() });
    toast("Demanda registrada.");
    onDone();
  };

  return (
    <form ref={form} noValidate onSubmit={submit} className="space-y-5">
      <Input label="Qual é o problema?" placeholder="Ex.: calçada quebrada em frente ao posto" maxLength={80} {...field("title")} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Select label="Assunto" placeholder="Selecione" options={categories.map((c) => ({ value: c, label: c }))} {...field("category")} />
        <Input label="Onde acontece?" hint="Rua ou ponto de referência." maxLength={80} {...field("place")} />
      </div>
      <Textarea label="O que acontece e quem é afetado?" hint="Não inclua nomes nem telefones de outras pessoas." rows={4} maxLength={600} {...field("description")} />
      <Button type="submit">Registrar</Button>
      <p><DemoTag>Fica só neste navegador. Nada é enviado à prefeitura.</DemoTag></p>
    </form>
  );
}
