import { BriefcaseBusiness, GraduationCap, HeartHandshake, UsersRound, type LucideIcon } from "lucide-react";
import type { AgeGroup, PillarId } from "@/types";

export interface Pillar {
  id: PillarId;
  label: string;
  icon: LucideIcon;
  panel: string;
  description: string;
  landing: string;
  blurb: Record<AgeGroup, string>;
}

export const pillars: Pillar[] = [
  {
    id: "educacao",
    label: "Educação",
    icon: GraduationCap,
    panel: "bg-secondary text-surface",
    description: "Cursos, bolsas, trilhas e aprendizagem.",
    landing: "Do reforço escolar à universidade, passando por cursos curtos e letramento digital. Aprender não tem idade limite.",
    blurb: {
      crianca: "Missões para aprender brincando.",
      jovem: "Cursos, bolsas e preparação para a universidade.",
      adulto: "Cursos para avançar ou recomeçar.",
      idoso: "Aprender no seu ritmo, do celular à escrita.",
    },
  },
  {
    id: "oportunidades",
    label: "Oportunidades",
    icon: BriefcaseBusiness,
    panel: "bg-accent text-primary",
    description: "Empregos, estágios, mentorias e empreendedorismo.",
    landing: "Primeiro emprego, recolocação, mentoria e apoio a quem empreende, com o caminho explicado passo a passo.",
    blurb: {
      crianca: "Oficinas e mostras para participar.",
      jovem: "Estágio, aprendizagem e mentoria.",
      adulto: "Vagas, mentorias e apoio ao seu negócio.",
      idoso: "Trabalho flexível e troca de experiência.",
    },
  },
  {
    id: "rede-de-apoio",
    label: "Rede de apoio",
    icon: HeartHandshake,
    panel: "bg-support-dark text-surface",
    description: "Saúde, orientação, assistência e serviços.",
    landing: "Saúde, assistência social, moradia e direitos. Saber onde procurar ajuda também é uma forma de acesso.",
    blurb: {
      crianca: "Cuidado e proteção, com seu responsável.",
      jovem: "Saúde mental, direitos e orientação.",
      adulto: "Saúde, moradia, assistência e direitos.",
      idoso: "Saúde, benefícios e serviços próximos.",
    },
  },
  {
    id: "comunidade",
    label: "Comunidade",
    icon: UsersRound,
    panel: "bg-primary text-surface",
    description: "Projetos locais, demandas e participação social.",
    landing: "Projetos do território, demandas do bairro e espaços de encontro. O que cada pessoa conquista fortalece quem está em volta.",
    blurb: {
      crianca: "Histórias e encontros do seu bairro.",
      jovem: "Coletivos, cultura e projetos locais.",
      adulto: "Projetos e demandas do seu território.",
      idoso: "Convivência, memória e encontros.",
    },
  },
];

export const pillarById = Object.fromEntries(pillars.map((p) => [p.id, p])) as Record<PillarId, Pillar>;
