export type AgeGroup = "crianca" | "jovem" | "adulto" | "idoso";

export type PillarId = "educacao" | "oportunidades" | "rede-de-apoio" | "comunidade";

export type InterestId =
  | "educacao"
  | "primeiro-emprego"
  | "desenvolvimento-profissional"
  | "empreendedorismo"
  | "saude"
  | "assistencia-social"
  | "direitos"
  | "moradia"
  | "cultura"
  | "inclusao-digital"
  | "comunidade";

export interface Guardian {
  name: string;
  relation: string;
  /** Protótipo: guardado só no navegador. Em produção, vira autenticação do responsável. */
  pin: string;
}

export interface Profile {
  name: string;
  ageGroup: AgeGroup;
  ageRange: string;
  city: string;
  district: string;
  interests: InterestId[];
  goals: string[];
  largeText: boolean;
  guardian?: Guardian;
}

export interface Quiz {
  question: string;
  options: string[];
  /** Posição da resposta certa em `options`. */
  answer: number;
  why: string;
}

export interface Step {
  title: string;
  text: string;
  quiz?: Quiz;
}

/** O que a pessoa pode pedir em um item. Sem ação, o item é só para ler e praticar. */
export type ActionId = "inscricao" | "candidatura" | "agendamento" | "participacao";

/** Horário semanal. As datas são calculadas a partir de hoje, para a demonstração não vencer. */
export interface Session {
  /** 0 = domingo. */
  weekday: number;
  time: string;
}

export interface CatalogItem {
  id: string;
  title: string;
  summary: string;
  pillar: PillarId;
  kind: string;
  format: string;
  effort: string;
  audiences: AgeGroup[];
  interests: InterestId[];
  minAge?: number;
  steps: Step[];
  /** Organização fictícia que oferece o item. */
  org?: string;
  place?: string;
  pay?: string;
  spots?: number;
  offers?: string[];
  requirements?: string[];
  action?: ActionId;
  closesInDays?: number;
  sessions?: Session[];
  /** Quantas semanas mostrar a partir de hoje. Padrão: 3. */
  weeks?: number;
  choices?: { label: string; options: { name: string; detail: string }[] };
  /** Só para demandas do bairro. */
  support?: { base: number; goal: number; timeline: { title: string; text: string; done: boolean }[] };
}

/** O mínimo para abrir um pedido. Vale para itens do catálogo e para parceiros. */
export type Bookable = Pick<CatalogItem, "id" | "title" | "sessions" | "weeks" | "choices">;

export type NicheId =
  | "juridico" | "psicologia" | "saude" | "financas" | "carreira" | "negocios"
  | "tecnologia" | "educacao" | "casa" | "beleza" | "comunicacao";

export type PartnerType = "profissional" | "empresa" | "coletivo";
export type PartnerMode = "Online" | "Presencial";

/** Profissional, empresa ou coletivo cadastrado em Apoios. */
export interface Partner extends Bookable {
  type: PartnerType;
  niche: NicheId;
  role: string;
  summary: string;
  /** Situações nas palavras de quem procura ajuda. */
  helps: string[];
  modes: PartnerMode[];
  place?: string;
  /** Ausente em áreas cujo conselho restringe divulgar preço. Ver `regulated` em `config/niches.ts`. */
  price?: string;
  free?: boolean;
  audiences: AgeGroup[];
  minAge?: number;
  /** Como é a primeira conversa. */
  first: string;
  bring?: string[];
  access?: string[];
}

/** Cadastro enviado em /parceiros. Fica em análise até alguém da equipe conferir. */
export interface PartnerApplication {
  title: string;
  type: PartnerType;
  niche: NicheId;
  role: string;
  helps: string[];
  modes: PartnerMode[];
  place: string;
  offer: string;
  contact: string;
  createdAt: string;
}

/** Inscrição, candidatura, agendamento ou participação registrada pela pessoa. */
export interface ServiceRequest {
  /** Item do catálogo ou parceiro. */
  itemId: string;
  createdAt: string;
  slot?: string;
  choice?: string;
  contact: string;
  note: string;
}

export interface Demand {
  id: string;
  title: string;
  category: string;
  place: string;
  description: string;
  createdAt: string;
}

export interface JourneyEntry {
  itemId: string;
  done: number;
}

export interface AppState {
  profile: Profile | null;
  favorites: string[];
  journey: JourneyEntry[];
  readNotifications: string[];
  requests: ServiceRequest[];
  /** Demandas do catálogo que a pessoa apoia. */
  supports: string[];
  demands: Demand[];
  partnerApplication: PartnerApplication | null;
}
