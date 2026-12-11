import type { Metadata } from "next";
import Link from "next/link";
import { PartnerSignup } from "@/components/partners/partner-signup";
import { buttonClass } from "@/components/ui/button";
import { DemoTag } from "@/components/ui/display";
import { Pattern } from "@/components/ui/pattern";
import { Wordmark } from "@/components/ui/wordmark";
import { niches } from "@/config/niches";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Seja parceiro", description: "Para profissionais, empresas e coletivos que querem atender a comunidade." };

const container = "mx-auto max-w-6xl px-5 sm:px-8";
const heading = "font-display text-3xl font-extrabold tracking-tight sm:text-4xl";

const ways = [
  { title: "Atenda", who: "Profissionais e coletivos", text: "Reserve algumas horas do mês. Você define quantas, em que dias e para quem." },
  { title: "Contrate e compre", who: "Empresas", text: "Abra vagas de entrada e conheça fornecedores da comunidade para o seu negócio." },
  { title: "Financie", who: "Empresas e institutos", text: "Pague atendimentos feitos por outros parceiros e acompanhe quantas conversas aconteceram, sem dados pessoais." },
];

export default function PartnersPage() {
  return (
    <>
      <header className={cn(container, "flex h-18 items-center justify-between gap-4")}>
        <Link href="/" aria-label={`${site.name}, página inicial`}><Wordmark /></Link>
        <a href="#cadastro" className={buttonClass({ variant: "dark", size: "sm" })}>Cadastrar</a>
      </header>
      <main>
        <section className={cn(container, "pt-4")}>
          <div className="grid overflow-hidden rounded-panel bg-support-dark text-surface md:grid-cols-[1fr_30%]">
            <div className="p-7 sm:p-12">
              <h1 className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">Tem alguém procurando o que você sabe fazer.</h1>
              <p className="mt-5 max-w-xl text-lg sm:text-xl">Cadastre seu trabalho em Apoios e seja encontrado por pessoas negras que precisam de orientação, atendimento ou de uma primeira chance.</p>
              <a href="#cadastro" className={buttonClass({ variant: "light", className: "mt-8" })}>Fazer meu cadastro</a>
            </div>
            <div aria-hidden className="h-20 text-accent md:h-full"><Pattern pillar="rede-de-apoio" size={56} /></div>
          </div>
        </section>

        <section className={cn(container, "py-16 sm:py-24")}>
          <h2 className={heading}>Três formas de participar</h2>
          <dl className="mt-8">
            {ways.map((w) => (
              <div key={w.title} className="grid gap-x-10 gap-y-1 border-t border-line py-6 md:grid-cols-[2fr_3fr] md:items-baseline">
                <dt><span className="block font-display text-2xl font-bold">{w.title}</span><span className="text-muted">{w.who}</span></dt>
                <dd className="max-w-prose text-lg">{w.text}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-10 font-display text-xl font-bold">Áreas que já têm espaço</h3>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3 text-lg">
            {niches.map(({ id, label, icon: Icon }) => <li key={id} className="flex items-center gap-2"><Icon aria-hidden className="size-5 text-secondary" />{label}</li>)}
          </ul>
        </section>

        <section id="cadastro" className="bg-sunken py-16 sm:py-24">
          <div className={cn(container, "grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16")}>
            <div>
              <h2 className={heading}>Seu cadastro</h2>
              <p className="mt-4 text-lg text-muted">Leva uns três minutos. Antes de publicar, uma pessoa da equipe confere os dados: quem procura ajuda precisa saber que pode confiar.</p>
            </div>
            <div className="min-w-0 rounded-panel bg-background p-5 sm:p-8"><PartnerSignup /></div>
          </div>
        </section>
      </main>
      <footer className={cn(container, "flex flex-wrap items-center justify-between gap-4 py-8")}>
        <Wordmark className="text-xl" />
        <DemoTag>Protótipo de hackathon. Os parceiros exibidos são fictícios.</DemoTag>
      </footer>
    </>
  );
}
