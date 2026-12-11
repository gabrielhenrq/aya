import type { AgeGroup } from "@/types";

export interface Track {
  id: string;
  title: string;
  text: string;
  audiences: AgeGroup[];
  itemIds: string[];
}

/** Trilhas: sequências sugeridas de itens do catálogo, inclusive de outras áreas. */
export const tracks: Track[] = [
  { id: "cientistas", title: "Pequenos cientistas", text: "Inventar, testar e contar o que descobriu.", audiences: ["crianca"], itemIds: ["missao-inventores", "missao-codigo", "missao-mancala"] },
  { id: "nossa-historia", title: "Nossa história", text: "Símbolos, livros e histórias que vieram de longe.", audiences: ["crianca"], itemIds: ["missao-adinkra", "missao-livro", "contos"] },
  { id: "universidade", title: "Rumo à universidade", text: "Da prova à permanência, na ordem certa.", audiences: ["jovem"], itemIds: ["enem-prouni", "redacao", "cotas"] },
  { id: "primeiro-trabalho", title: "Primeiro trabalho", text: "Currículo, entrevista e direitos antes de começar.", audiences: ["jovem"], itemIds: ["curriculo-zero", "entrevista", "trabalho-direitos"] },
  { id: "tecnologia", title: "Entrada na tecnologia", text: "Para quem nunca programou e quer trabalhar na área.", audiences: ["jovem", "adulto"], itemIds: ["logica", "planilhas", "dev-junior"] },
  { id: "negocio", title: "Meu negócio de pé", text: "Contas em ordem antes de crescer.", audiences: ["adulto"], itemIds: ["financas", "planilhas", "negocio", "microcredito"] },
  { id: "retomada", title: "Voltar a estudar", text: "Do ensino básico à faculdade.", audiences: ["adulto"], itemIds: ["eja", "enem-prouni", "cotas"] },
  { id: "vida-digital", title: "Vida digital sem medo", text: "Do primeiro ajuste aos serviços do governo.", audiences: ["idoso"], itemIds: ["celular", "golpes", "govbr"] },
  { id: "direitos-mao", title: "Direitos na mão", text: "O que pedir, onde pedir e o que levar.", audiences: ["idoso"], itemIds: ["direitos-60", "cras", "bpc"] },
];
