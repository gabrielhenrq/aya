"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { DemoTag } from "@/components/ui/display";
import { Checkbox, Choice, Input, Select, Textarea } from "@/components/ui/field";
import { useToast } from "@/components/ui/toast";
import { nicheById, niches, partnerTypes } from "@/config/niches";
import { useApp } from "@/hooks/use-app";
import { isContact } from "@/lib/contact";
import type { NicheId, PartnerMode, PartnerType } from "@/types";

const typeHints: Record<PartnerType, string> = {
  profissional: "Você atende em seu próprio nome",
  empresa: "Contrata, compra, orienta ou atende",
  coletivo: "Grupo, rede ou associação",
};
const offers = ["Horas sem custo por mês", "Atendimento com preço social", "Mentoria", "Vagas de trabalho ou estágio", "Compra de fornecedores da comunidade", "Pagar atendimentos feitos por outros parceiros"];
const modes: PartnerMode[] = ["Online", "Presencial"];

export function PartnerForm() {
  const { applyAsPartner } = useApp();
  const toast = useToast();
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState({ title: "", role: "", niche: "", helps: "", place: "", offer: "", contact: "" });
  const [type, setType] = useState<PartnerType>("profissional");
  const [picked, setPicked] = useState<PartnerMode[]>([]);
  const [agreed, setAgreed] = useState(false);
  const [tried, setTried] = useState(false);

  const helps = values.helps.split("\n").map((h) => h.trim()).filter(Boolean).slice(0, 5);
  const inPerson = picked.includes("Presencial");
  const errors = {
    title: values.title.trim().length < 3 ? "Informe o nome." : undefined,
    role: values.role.trim().length < 4 ? "Diga em poucas palavras o que você faz." : undefined,
    niche: values.niche ? undefined : "Escolha uma área.",
    helps: helps.length ? undefined : "Escreva pelo menos uma situação.",
    modes: picked.length ? undefined : "Escolha pelo menos uma forma.",
    place: inPerson && !values.place.trim() ? "Informe onde você atende." : undefined,
    offer: values.offer ? undefined : "Escolha o que você quer oferecer.",
    contact: isContact(values.contact) ? undefined : "Informe um e-mail ou um telefone com DDD.",
    agreed: agreed ? undefined : "É preciso concordar para participar.",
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
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[aria-invalid=true], [data-invalid] input")?.focus());
      return;
    }
    applyAsPartner({
      title: values.title.trim(), role: values.role.trim(), type, niche: values.niche as NicheId, helps, modes: picked,
      place: inPerson ? values.place.trim() : "", offer: values.offer, contact: values.contact.trim(),
    });
    toast("Cadastro enviado para análise.");
  };

  return (
    <form ref={form} noValidate onSubmit={submit} className="space-y-7">
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Quem está se cadastrando?</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {(Object.keys(partnerTypes) as PartnerType[]).map((t) => <Choice key={t} type="radio" name="tipo" label={partnerTypes[t]} hint={typeHints[t]} checked={type === t} onChange={() => setType(t)} />)}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label={type === "profissional" ? "Seu nome" : "Nome"} maxLength={60} autoComplete={type === "profissional" ? "name" : "organization"} {...field("title")} />
        <Input label="O que você faz" placeholder="Ex.: advocacia trabalhista" maxLength={60} {...field("role")} />
      </div>
      <Select label="Área" placeholder="Selecione" options={niches.map((n) => ({ value: n.id, label: n.label }))} {...field("niche")}
        hint={values.niche && nicheById[values.niche as NicheId].regulated ? "Nesta área, o perfil público não mostra valores nem gratuidade." : undefined} />
      <Textarea label="Em que situações você ajuda?" hint="Uma por linha, até cinco, com as palavras de quem vai procurar. Ex.: fui demitida e não recebi." rows={4} maxLength={400} {...field("helps")} />
      <fieldset data-invalid={tried && errors.modes ? "" : undefined}>
        <legend className="mb-2 text-sm font-semibold">Como você atende?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {modes.map((m) => <Choice key={m} type="checkbox" name="forma" label={m} checked={picked.includes(m)} onChange={() => setPicked((p) => modes.filter((x) => (x === m) !== p.includes(x)))} />)}
        </div>
        {tried && errors.modes && <p role="alert" className="mt-2 text-sm font-medium text-danger">{errors.modes}</p>}
      </fieldset>
      {inPerson && <Input label="Onde você atende?" hint="Bairro e cidade. O endereço completo só vai para quem marcar." maxLength={80} {...field("place")} />}
      <Select label="O que você quer oferecer?" placeholder="Selecione" options={offers.map((o) => ({ value: o, label: o }))} {...field("offer")} />
      <Input label="Contato para a nossa equipe" hint="Não aparece no perfil." placeholder="E-mail ou telefone com DDD" maxLength={80} {...field("contact")} />
      <Checkbox checked={agreed} error={tried ? errors.agreed : undefined} onChange={(e) => setAgreed(e.target.checked)}
        label="Vou atender com respeito, guardar sigilo e informar qualquer custo antes de começar." />
      <div className="space-y-3">
        <Button type="submit" className="w-full sm:w-auto">Enviar cadastro</Button>
        <p><DemoTag>Envio simulado: os dados ficam só neste navegador.</DemoTag></p>
      </div>
    </form>
  );
}
