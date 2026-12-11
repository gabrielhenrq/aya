"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/display";
import { Pattern } from "@/components/ui/pattern";
import { Wordmark } from "@/components/ui/wordmark";
import { pillars } from "@/config/pillars";
import { site } from "@/config/site";
import { useApp } from "@/hooks/use-app";
import { useHtmlFlag } from "@/hooks/use-html-flag";
import { cn } from "@/lib/cn";
import { emptyDraft, stepNames, toProfile, validate, type Draft, type Errors } from "./draft";
import { AccessStep, BasicsStep, FinishStep, GoalsStep, InterestsStep, WelcomeStep } from "./steps";

const DRAFT_KEY = "aya:rascunho";
const LAST = stepNames.length - 1;

function copyFor(step: number, d: Draft): { title: string; text?: string } {
  const child = d.ageGroup === "crianca";
  const name = d.name.trim().split(" ")[0];
  return [
    { title: "Que bom ter você aqui.", text: `A ${site.name} conecta pessoas negras a educação, oportunidades, serviços e redes de apoio em todas as fases da vida.` },
    { title: "Quem está acessando a plataforma?", text: "O conteúdo muda de acordo com a fase da vida." },
    child
      ? { title: "Um adulto começa por aqui", text: "O perfil infantil é sempre criado e acompanhado por um responsável." }
      : { title: "Conte um pouco sobre você" },
    { title: child ? `Do que ${name} gosta?` : `O que interessa a você, ${name}?`, text: "Escolha quantos quiser. Dá para mudar depois." },
    { title: "O que você gostaria de encontrar por aqui?", text: "Marque tudo o que fizer sentido agora." },
    child
      ? { title: `Tudo pronto para ${name} começar.`, text: "As missões já estão separadas. Explorem o painel juntos." }
      : { title: `Tudo pronto, ${name}.`, text: "Montamos seu painel a partir do que você contou." },
  ][step];
}

export function Onboarding() {
  const router = useRouter();
  const { ready, profile, createProfile } = useApp();
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [restored, setRestored] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);

  useHtmlFlag("text", "large", draft.ageGroup === "idoso");

  // Recarregar a página não perde as respostas.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? "null");
      if (saved) { setDraft({ ...emptyDraft, ...saved.draft }); setStep(saved.step); }
    } catch {
      sessionStorage.removeItem(DRAFT_KEY);
    }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (restored) sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ draft, step }));
  }, [draft, step, restored]);

  useEffect(() => {
    if (!profile) return;
    sessionStorage.removeItem(DRAFT_KEY);
    router.replace("/inicio");
  }, [profile, router]);

  const go = (next: number) => {
    setErrors({});
    setStep(next);
    requestAnimationFrame(() => { window.scrollTo({ top: 0 }); heading.current?.focus({ preventScroll: true }); });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (step === LAST) return createProfile(toProfile(draft));
    const found = validate(step, draft);
    if (!Object.keys(found).length) return go(step + 1);
    setErrors(found);
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
  };

  const set = (patch: Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setErrors((e) => Object.fromEntries(Object.entries(e).filter(([key]) => !(key in patch))));
  };

  if (!ready || !restored || profile) {
    return <main aria-busy="true" className="mx-auto max-w-xl space-y-4 px-5 py-24"><span className="sr-only">Carregando</span><Skeleton className="h-12" /><Skeleton className="h-64" /></main>;
  }

  const props = { draft, errors, set };
  const { title, text } = copyFor(step, draft);

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[minmax(18rem,2fr)_5fr]">
      {/* O pano se completa conforme a pessoa avança. */}
      <aside aria-hidden className="grid h-14 grid-cols-4 bg-primary lg:sticky lg:top-0 lg:h-dvh">
        {pillars.map(({ id, panel }, i) => (
          <div key={id} className={cn("transition-[clip-path] duration-700 ease-out", panel, id === "comunidade" && "text-accent")}
            style={{ clipPath: `inset(0 0 ${Math.max(0, 100 - Math.max(0.15, (step - i * 0.6) / 2.6) * 100)}% 0)` }}>
            <Pattern pillar={id} size={40} />
          </div>
        ))}
      </aside>

      <main className="mx-auto flex w-full max-w-2xl flex-col px-5 py-6 sm:px-8 lg:min-h-dvh lg:py-10">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label={`${site.name}, página inicial`}><Wordmark /></Link>
          <p className="text-sm text-muted">Etapa {step + 1} de {stepNames.length}: {stepNames[step]}</p>
        </div>
        <div role="progressbar" aria-label="Progresso do cadastro" aria-valuemin={1} aria-valuemax={stepNames.length} aria-valuenow={step + 1} className="mt-5 h-1.5 overflow-hidden rounded-full bg-primary/12">
          <div className="h-full rounded-full bg-secondary transition-[width] duration-500" style={{ width: `${((step + 1) / stepNames.length) * 100}%` }} />
        </div>

        <form ref={form} noValidate onSubmit={submit} className="flex flex-1 flex-col justify-center pt-10">
          <div key={step} className="animate-enter">
            <h1 ref={heading} tabIndex={-1} className="title-page break-words outline-none">{title}</h1>
            {text && <p className="mt-3 text-lg text-muted">{text}</p>}
            <div className="mt-8">
              {step === 0 && <WelcomeStep />}
              {step === 1 && <AccessStep {...props} />}
              {step === 2 && <BasicsStep {...props} />}
              {step === 3 && <InterestsStep {...props} />}
              {step === 4 && <GoalsStep {...props} />}
              {step === 5 && <FinishStep {...props} />}
            </div>
          </div>
          <div className="mt-10 flex items-center justify-between gap-3 pb-6">
            {step > 0 ? <Button variant="ghost" onClick={() => go(step - 1)}><ArrowLeft aria-hidden className="size-5" /> Voltar</Button> : <span />}
            <Button type="submit">
              {step === 0 ? "Criar meu perfil" : step === LAST ? "Ir para o painel" : "Continuar"}
              <ArrowRight aria-hidden className="size-5" />
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
