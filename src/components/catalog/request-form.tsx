"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { DemoTag } from "@/components/ui/display";
import { Checkbox, Choice, Input, Textarea } from "@/components/ui/field";
import { useToast } from "@/components/ui/toast";
import { actions } from "@/config/actions";
import { useApp, useProfile } from "@/hooks/use-app";
import { isContact } from "@/lib/contact";
import { formatSession, nextSessions } from "@/lib/dates";
import type { ActionId, Bookable } from "@/types";

export function RequestForm({ item, action, onDone }: { item: Bookable; action: ActionId; onDone(): void }) {
  const copy = actions[action];
  const profile = useProfile();
  const { addRequest } = useApp();
  const toast = useToast();
  const form = useRef<HTMLFormElement>(null);
  const [slots] = useState(() => nextSessions(item).map((d) => d.toISOString()));
  const [values, setValues] = useState({ slot: "", choice: "", contact: "", note: "", talked: false });
  const [tried, setTried] = useState(false);
  const child = profile.ageGroup === "crianca";
  const minor = profile.ageRange === "13-15" || profile.ageRange === "16-17";

  const errors = {
    choice: item.choices && !values.choice ? "Escolha uma opção." : undefined,
    slot: slots.length && !values.slot ? "Escolha uma data." : undefined,
    contact: isContact(values.contact) ? undefined : "Informe um e-mail ou um telefone com DDD.",
    note: copy.noteRequired && values.note.trim().length < 20 ? "Escreva pelo menos uma frase completa." : undefined,
    talked: minor && !values.talked ? "Converse com uma pessoa responsável antes de enviar." : undefined,
  };
  const show = (key: keyof typeof errors) => (tried ? errors[key] : undefined);
  const set = (patch: Partial<typeof values>) => setValues((v) => ({ ...v, ...patch }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean)) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[aria-invalid=true], [data-invalid] input")?.focus());
      return;
    }
    addRequest({ itemId: item.id, slot: values.slot || undefined, choice: values.choice || undefined, contact: values.contact.trim(), note: values.note.trim() });
    toast(`${copy.registered}.`);
    onDone();
  };

  const group = (key: "choice" | "slot", legend: string, options: { value: string; label: string; hint?: string }[]) => (
    <fieldset data-invalid={show(key) ? "" : undefined}>
      <legend className="mb-2 text-sm font-semibold">{legend}</legend>
      <div className="grid gap-2">
        {options.map((o) => <Choice key={o.value} type="radio" name={key} label={o.label} hint={o.hint} checked={values[key] === o.value} onChange={() => set({ [key]: o.value })} />)}
      </div>
      {show(key) && <p role="alert" className="mt-2 text-sm font-medium text-danger">{errors[key]}</p>}
    </fieldset>
  );

  return (
    <form ref={form} noValidate onSubmit={submit} className="space-y-6">
      {item.choices && group("choice", item.choices.label, item.choices.options.map((o) => ({ value: o.name, label: o.name, hint: o.detail })))}
      {slots.length > 0 && group("slot", "Quando?", slots.map((s) => ({ value: s, label: formatSession(s) })))}
      <Input label={child ? "Contato do responsável" : "Como a equipe fala com você?"} placeholder="E-mail ou telefone com DDD" maxLength={80} value={values.contact} error={show("contact")} onChange={(e) => set({ contact: e.target.value })} />
      <Textarea label={copy.note} hint={copy.noteHint} maxLength={600} rows={4} value={values.note} error={show("note")} onChange={(e) => set({ note: e.target.value })} />
      {minor && <Checkbox label="Conversei com uma pessoa responsável por mim sobre isso." checked={values.talked} error={show("talked")} onChange={(e) => set({ talked: e.target.checked })} />}
      <div className="space-y-3">
        <Button type="submit" className="w-full sm:w-auto">{copy.submit}</Button>
        <p><DemoTag>Envio simulado: os dados ficam só neste navegador.</DemoTag></p>
      </div>
    </form>
  );
}
