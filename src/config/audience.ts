import type { AgeGroup, InterestId } from "@/types";

export const interests: { id: InterestId; label: string }[] = [
  { id: "educacao", label: "Educação" },
  { id: "primeiro-emprego", label: "Primeiro emprego" },
  { id: "desenvolvimento-profissional", label: "Desenvolvimento profissional" },
  { id: "empreendedorismo", label: "Empreendedorismo" },
  { id: "saude", label: "Saúde e bem-estar" },
  { id: "assistencia-social", label: "Assistência social" },
  { id: "direitos", label: "Direitos" },
  { id: "moradia", label: "Moradia" },
  { id: "cultura", label: "Cultura" },
  { id: "inclusao-digital", label: "Inclusão digital" },
  { id: "comunidade", label: "Comunidade" },
];

export const interestLabel = Object.fromEntries(interests.map((i) => [i.id, i.label])) as Record<InterestId, string>;

const childInterests: InterestId[] = ["educacao", "cultura", "inclusao-digital", "saude", "comunidade"];

export const interestsFor = (group: AgeGroup) =>
  group === "crianca" ? interests.filter((i) => childInterests.includes(i.id)) : interests;

export interface Goal {
  id: string;
  label: string;
  interests: InterestId[];
}

export interface AudienceContent {
  label: string;
  hint: string;
  ageRanges: { value: string; label: string; min: number }[];
  goals: Goal[];
  subtitle: string;
  recommendationsTitle: string;
  journeyTitle: string;
  shortcuts: InterestId[];
  landing: { title: string; text: string; points: string[] };
}

export const audience: Record<AgeGroup, AudienceContent> = {
  crianca: {
    label: "Criança",
    hint: "Com responsável. Até 12 anos.",
    ageRanges: [
      { value: "4-6", label: "4 a 6 anos", min: 4 },
      { value: "7-9", label: "7 a 9 anos", min: 7 },
      { value: "10-12", label: "10 a 12 anos", min: 10 },
    ],
    goals: [
      { id: "escola", label: "Apoio com a escola", interests: ["educacao"] },
      { id: "criar", label: "Atividades criativas", interests: ["cultura"] },
      { id: "historias", label: "Histórias e cultura negra", interests: ["cultura"] },
      { id: "perto", label: "Atividades perto de casa", interests: ["comunidade"] },
    ],
    subtitle: "Suas missões estão prontas. Escolha uma e comece.",
    recommendationsTitle: "Mais coisas para descobrir",
    journeyTitle: "Suas missões",
    shortcuts: ["educacao", "cultura", "inclusao-digital"],
    landing: {
      title: "Aprender com alguém por perto",
      text: "O cadastro é feito por um responsável, que define um PIN para proteger o perfil.",
      points: ["Missões educativas", "Conquistas a cada etapa", "Só conteúdo adequado à idade"],
    },
  },
  jovem: {
    label: "Adolescente ou jovem",
    hint: "De 13 a 24 anos.",
    ageRanges: [
      { value: "13-15", label: "13 a 15 anos", min: 13 },
      { value: "16-17", label: "16 a 17 anos", min: 16 },
      { value: "18-24", label: "18 a 24 anos", min: 18 },
    ],
    goals: [
      { id: "emprego", label: "Meu primeiro emprego", interests: ["primeiro-emprego"] },
      { id: "bolsa", label: "Uma bolsa de estudos", interests: ["educacao"] },
      { id: "habilidade", label: "Uma habilidade nova", interests: ["desenvolvimento-profissional", "inclusao-digital"] },
      { id: "mentoria", label: "Alguém que me oriente", interests: ["desenvolvimento-profissional"] },
      { id: "cultura", label: "Cultura e coletivos", interests: ["cultura", "comunidade"] },
    ],
    subtitle: "Existem novas possibilidades esperando por você.",
    recommendationsTitle: "Encontramos possibilidades para você",
    journeyTitle: "Continue sua jornada",
    shortcuts: ["primeiro-emprego", "educacao", "desenvolvimento-profissional", "cultura"],
    landing: {
      title: "O primeiro passo, com direção",
      text: "Estudo e trabalho lado a lado, para quem está escolhendo o próprio caminho.",
      points: ["Primeiro emprego e estágio", "Bolsas e cursos", "Mentoria com quem já passou por isso"],
    },
  },
  adulto: {
    label: "Adulto",
    hint: "De 25 a 59 anos.",
    ageRanges: [
      { value: "25-39", label: "25 a 39 anos", min: 25 },
      { value: "40-49", label: "40 a 49 anos", min: 40 },
      { value: "50-59", label: "50 a 59 anos", min: 50 },
    ],
    goals: [
      { id: "trabalho", label: "Um trabalho melhor", interests: ["desenvolvimento-profissional"] },
      { id: "negocio", label: "Apoio para o meu negócio", interests: ["empreendedorismo"] },
      { id: "estudar", label: "Voltar a estudar", interests: ["educacao"] },
      { id: "servicos", label: "Serviços para mim e minha família", interests: ["assistencia-social", "saude"] },
      { id: "direitos", label: "Entender meus direitos", interests: ["direitos", "moradia"] },
    ],
    subtitle: "Existem novas possibilidades esperando por você.",
    recommendationsTitle: "Encontramos possibilidades para você",
    journeyTitle: "Continue sua jornada",
    shortcuts: ["desenvolvimento-profissional", "empreendedorismo", "assistencia-social", "moradia"],
    landing: {
      title: "Avançar ou recomeçar",
      text: "Carreira, negócio próprio e serviços que sustentam a rotina de quem cuida de muita gente.",
      points: ["Recolocação e carreira", "Apoio a quem empreende", "Serviços para a família"],
    },
  },
  idoso: {
    label: "Pessoa idosa",
    hint: "A partir de 60 anos.",
    ageRanges: [
      { value: "60-69", label: "60 a 69 anos", min: 60 },
      { value: "70-79", label: "70 a 79 anos", min: 70 },
      { value: "80+", label: "80 anos ou mais", min: 80 },
    ],
    goals: [
      { id: "saude", label: "Cuidar da saúde", interests: ["saude"] },
      { id: "beneficios", label: "Entender meus direitos e benefícios", interests: ["direitos", "assistencia-social"] },
      { id: "celular", label: "Usar melhor o celular", interests: ["inclusao-digital"] },
      { id: "convivencia", label: "Conviver e conhecer pessoas", interests: ["comunidade", "cultura"] },
    ],
    subtitle: "Saúde, direitos e boas companhias, no seu tempo.",
    recommendationsTitle: "Encontramos possibilidades para você",
    journeyTitle: "Continue de onde parou",
    shortcuts: ["saude", "direitos", "inclusao-digital", "comunidade"],
    landing: {
      title: "No seu tempo, com letra maior",
      text: "O texto aumenta automaticamente e os caminhos são diretos, sem termos difíceis.",
      points: ["Saúde e direitos", "Celular sem mistério", "Convivência e memória"],
    },
  },
};

export const ageGroups = Object.keys(audience) as AgeGroup[];

export const relations = ["Mãe", "Pai", "Avó ou avô", "Tia ou tio", "Irmã ou irmão", "Tutor(a) legal", "Outro responsável"];
