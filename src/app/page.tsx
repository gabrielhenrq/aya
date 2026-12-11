import Link from "next/link";
import { Generations } from "@/components/landing/generations";
import { StartLink } from "@/components/landing/start-link";
import { WovenHero } from "@/components/landing/woven-hero";
import { buttonClass } from "@/components/ui/button";
import { DemoTag } from "@/components/ui/display";
import { Pattern } from "@/components/ui/pattern";
import { Wordmark } from "@/components/ui/wordmark";
import { niches } from "@/config/niches";
import { pillars } from "@/config/pillars";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

const container = "mx-auto max-w-7xl px-5 sm:px-8";
const heading = "font-display text-3xl font-extrabold tracking-tight sm:text-4xl";

const steps = [
  { title: "Conte quem você é", text: "Nome, faixa etária, bairro e interesses. Nada de documentos ou dados sensíveis." },
  { title: "Receba caminhos", text: "Seu painel reúne cursos, oportunidades e serviços que combinam com seu momento." },
  { title: "Avance passo a passo", text: "Cada oportunidade vira uma lista curta de etapas, e você acompanha o que já fez." },
];

const impact = [
  { title: "Menos distância", text: "Informação sobre bolsas, vagas e serviços reunida em um só lugar, em linguagem direta." },
  { title: "Mais permanência", text: "Apoio para continuar depois do primeiro passo, e não só para começar." },
  { title: "Território mais forte", text: "Demandas e projetos do bairro visíveis para quem pode participar." },
];

export default function LandingPage() {
  return (
    <>
      <header className="sticky top-0 z-30 bg-background">
        <div className={cn(container, "flex h-18 items-center justify-between gap-6")}>
          <a href="#topo" aria-label={`${site.name}, voltar ao topo`}><Wordmark /></a>
          <nav aria-label="Seções da página" className="hidden gap-8 text-base font-medium md:flex">
            <a href="#pilares" className="hover:text-secondary">Pilares</a>
            <a href="#geracoes" className="hover:text-secondary">Gerações</a>
            <a href="#como-funciona" className="hover:text-secondary">Como funciona</a>
            <a href="#apoios" className="hover:text-secondary">Apoios</a>
            <a href="#impacto" className="hover:text-secondary">Impacto</a>
          </nav>
          <StartLink label="Criar perfil" variant="dark" size="sm" />
        </div>
      </header>

      <main id="topo">
        <section className={cn(container, "grid items-center gap-10 pt-8 pb-16 lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-[6fr_5fr] lg:gap-16 lg:py-10")}>
          <div>
            <h1 className="font-display text-5xl leading-[1.02] font-extrabold tracking-tighter sm:text-7xl xl:text-[5.5rem]">
              Seu futuro começa com acesso.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">{site.tagline}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <StartLink />
              <a href="#pilares" className={buttonClass({ variant: "secondary" })}>Conhecer a plataforma</a>
            </div>
            <p className="mt-6 text-base text-muted">Feita para a população negra brasileira, da infância à maturidade.</p>
          </div>
          <WovenHero className="h-64 sm:h-96 lg:h-[min(38rem,78dvh)]" />
        </section>

        <section id="pilares" className="bg-surface py-20 sm:py-28">
          <div className={container}>
            <h2 className={cn(heading, "max-w-2xl")}>Quatro frentes, porque uma conquista depende da outra</h2>
            <div className="mt-12">
              {pillars.map(({ id, label, landing, description, panel }) => (
                <article key={id} className="grid gap-x-10 gap-y-3 border-t border-line py-7 sm:grid-cols-[7rem_1fr] lg:grid-cols-[7rem_4fr_7fr] lg:items-center">
                  <div aria-hidden className={cn("h-14 overflow-hidden sm:row-span-2 sm:h-full sm:min-h-24 lg:row-span-1", panel)}><Pattern pillar={id} size={28} /></div>
                  <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{label}</h3>
                  <div>
                    <p className="max-w-prose text-lg">{landing}</p>
                    <p className="mt-1.5 text-muted">{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="geracoes" className={cn(container, "py-20 sm:py-28")}><Generations /></section>

        <section id="como-funciona" className="bg-sunken py-20 sm:py-28">
          <div className={container}>
            <h2 className={heading}>Como funciona</h2>
            <ol className="mt-10 grid gap-10 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span aria-hidden className="font-display text-5xl font-extrabold text-secondary">{i + 1}</span>
                  <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 max-w-sm text-lg text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="apoios" className={cn(container, "grid gap-10 py-20 sm:py-28 lg:grid-cols-[3fr_2fr] lg:gap-20")}>
          <div>
            <h2 className={heading}>Gente que entende do assunto, perto de quem precisa</h2>
            <p className="mt-4 max-w-prose text-lg text-muted">Em Apoios, profissionais, empresas e coletivos abrem a agenda para orientar, atender e contratar. A pessoa conta o problema com as próprias palavras e encontra com quem falar.</p>
            <Link href="/parceiros" className={buttonClass({ variant: "dark", className: "mt-8" })}>Quero ser parceiro</Link>
          </div>
          <ul className="grid content-start gap-x-6 gap-y-4 text-lg font-medium sm:grid-cols-2">
            {niches.map(({ id, label, icon: Icon }) => <li key={id} className="flex items-center gap-3"><Icon aria-hidden className="size-6 shrink-0 text-secondary" />{label}</li>)}
          </ul>
        </section>

        <section id="impacto" className="relative overflow-hidden bg-primary py-20 text-surface sm:py-28">
          <div aria-hidden className="absolute inset-y-0 right-0 hidden w-40 text-accent xl:block"><Pattern pillar="comunidade" size={80} /></div>
          <div className={container}>
            <div className="xl:pr-40">
              <h2 className={cn(heading, "max-w-2xl")}>O impacto que queremos construir</h2>
              <p className="mt-4 max-w-2xl text-lg text-surface/80">Este é um protótipo. Ainda não há resultados para mostrar, então aqui está o que vamos perseguir.</p>
              <div className="mt-12 grid gap-10 md:grid-cols-3">
                {impact.map((i) => (
                  <div key={i.title}>
                    <h3 className="text-xl font-bold text-accent">{i.title}</h3>
                    <p className="mt-2 text-lg text-surface/85">{i.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={cn(container, "flex flex-col items-start gap-6 py-20 sm:py-28")}>
          <h2 className="max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">O próximo passo leva menos de três minutos.</h2>
          <StartLink />
        </section>
      </main>

      <footer className="border-t border-line">
        <div className={cn(container, "flex flex-wrap items-center justify-between gap-4 py-8")}>
          <Wordmark className="text-xl" />
          <DemoTag>Protótipo de hackathon. Cursos, vagas, projetos e parceiros são exemplos.</DemoTag>
        </div>
      </footer>
    </>
  );
}
