"use client";

import { useState, type FormEvent } from "react";
import { GuardianSummary } from "@/components/kids/guardian-summary";
import { Button } from "@/components/ui/button";
import { Avatar, PageHeader } from "@/components/ui/display";
import { Checkbox, Chip, Input, Select } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { audience, interestsFor } from "@/config/audience";
import { useApp, useProfile } from "@/hooks/use-app";
import type { InterestId } from "@/types";
import { GuardianGate } from "./guardian-gate";

export function ProfileView() {
  const child = useProfile().ageGroup === "crianca";
  return <GuardianGate>{child && <GuardianSummary />}<ProfileForm /></GuardianGate>;
}

function ProfileForm() {
  const toast = useToast();
  const profile = useProfile();
  const { updateProfile, clearProfile } = useApp();
  const [form, setForm] = useState(profile);
  const [tried, setTried] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const content = audience[profile.ageGroup];

  const errors = {
    name: form.name.trim().length < 2 ? "Escreva um nome com pelo menos 2 letras." : undefined,
    city: form.city.trim() ? undefined : "Informe a cidade.",
    district: form.district.trim() ? undefined : "Informe o bairro.",
    interests: form.interests.length ? undefined : "Escolha pelo menos um interesse.",
  };
  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));
  const toggle = (id: InterestId) => set({ interests: form.interests.includes(id) ? form.interests.filter((i) => i !== id) : [...form.interests, id] });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    updateProfile({ ...form, name: form.name.trim(), city: form.city.trim(), district: form.district.trim() });
    toast("Perfil atualizado.");
  };
  const show = (key: keyof typeof errors) => (tried ? errors[key] : undefined);

  return (
    <div className="max-w-3xl space-y-10">
      <div className="flex items-center gap-5"><Avatar name={profile.name} className="size-16 text-xl" /><PageHeader title={profile.name} description={`Perfil: ${content.label.toLowerCase()}`} /></div>
      <form noValidate onSubmit={submit} className="space-y-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Nome de exibição" maxLength={40} value={form.name} error={show("name")} onChange={(e) => set({ name: e.target.value })} />
          <Select label="Faixa etária" options={content.ageRanges} value={form.ageRange} onChange={(e) => set({ ageRange: e.target.value })} />
          <Input label="Cidade" maxLength={60} value={form.city} error={show("city")} onChange={(e) => set({ city: e.target.value })} />
          <Input label="Bairro" maxLength={60} value={form.district} error={show("district")} onChange={(e) => set({ district: e.target.value })} />
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Interesses</legend>
          <div className="flex flex-wrap gap-2">{interestsFor(profile.ageGroup).map((i) => <Chip key={i.id} active={form.interests.includes(i.id)} onClick={() => toggle(i.id)}>{i.label}</Chip>)}</div>
          {show("interests") && <p role="alert" className="mt-2 text-sm font-medium text-danger">{errors.interests}</p>}
        </fieldset>
        <Checkbox label="Usar texto maior em toda a plataforma" checked={form.largeText} onChange={(e) => set({ largeText: e.target.checked })} />
        <Button type="submit">Salvar alterações</Button>
      </form>
      <section className="border-t border-line pt-8">
        <h2 className="title-section">Apagar perfil</h2>
        <p className="mt-2 mb-4 max-w-prose text-muted">Remove nome, interesses, jornada e itens salvos deste navegador. Use também para trocar o perfil de acesso.</p>
        <Button variant="secondary" onClick={() => setConfirming(true)}>Apagar meus dados</Button>
      </section>
      <Modal open={confirming} onClose={() => setConfirming(false)} title="Apagar este perfil?">
        <p className="text-lg text-muted">Tudo o que está salvo neste navegador será removido. Não dá para desfazer.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="danger" onClick={() => { clearProfile(); toast("Perfil apagado."); }}>Apagar perfil</Button>
          <Button variant="secondary" onClick={() => setConfirming(false)}>Manter perfil</Button>
        </div>
      </Modal>
    </div>
  );
}
