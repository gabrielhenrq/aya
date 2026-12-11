import { Brain, BriefcaseBusiness, Calculator, GraduationCap, Hammer, Laptop, Megaphone, Scale, Scissors, Stethoscope, Store, type LucideIcon } from "lucide-react";
import type { InterestId, NicheId, PartnerType } from "@/types";

export interface Niche {
  id: NicheId;
  label: string;
  icon: LucideIcon;
  /** Sinônimos para a busca. */
  words: string;
  interests: InterestId[];
  /**
   * Conselhos que restringem usar preço ou gratuidade como propaganda (OAB, Provimento 205/2021; CFP, Código de Ética, art. 20).
   * Nessas áreas o perfil não mostra valores: a condição é combinada na primeira conversa. Saúde segue a mesma regra por cautela.
   */
  regulated?: boolean;
  /** Caminho público, para quem não pode esperar ou não pode pagar. */
  publicPath?: string;
  /** Conteúdos do catálogo que ajudam a se preparar. */
  itemIds: string[];
}

export const niches: Niche[] = [
  { id: "juridico", label: "Jurídico", icon: Scale, words: "advogado advogada advocacia lei justiça processo direito demissão mandado mandada embora herança", interests: ["direitos"], regulated: true, publicPath: "A Defensoria Pública orienta e representa sem custo quem não pode pagar. Em caso de racismo, o Disque 100 recebe denúncias.", itemIds: ["racismo", "trabalho-direitos", "moradia"] },
  { id: "psicologia", label: "Psicologia", icon: Brain, words: "psicólogo psicóloga terapia terapeuta saúde mental ansiedade depressão", interests: ["saude"], regulated: true, publicPath: "A unidade básica de saúde e o CAPS atendem pelo SUS. Se está difícil agora, ligue 188: o CVV escuta a qualquer hora.", itemIds: ["escuta", "cuidadores"] },
  { id: "saude", label: "Saúde", icon: Stethoscope, words: "médico médica enfermeiro nutricionista dentista fisioterapia consulta", interests: ["saude"], regulated: true, publicPath: "Consultas e exames pelo SUS começam na unidade básica do bairro. Em emergência, ligue 192.", itemIds: ["saude-negra", "caminhada"] },
  { id: "financas", label: "Contas e impostos", icon: Calculator, words: "contador contadora contabilidade finanças dívida imposto mei nota fiscal dinheiro", interests: ["empreendedorismo", "assistencia-social"], publicPath: "Universidades mantêm Núcleos de Apoio Contábil e Fiscal (NAF), que orientam sem custo pessoas de baixa renda e MEI.", itemIds: ["financas", "planilhas", "negocio"] },
  { id: "carreira", label: "Carreira", icon: BriefcaseBusiness, words: "emprego vaga currículo entrevista rh recrutador trabalho recolocação", interests: ["primeiro-emprego", "desenvolvimento-profissional"], publicPath: "O SINE divulga vagas e encaminha para entrevistas sem cobrar nada.", itemIds: ["curriculo-zero", "recolocacao", "entrevista"] },
  { id: "negocios", label: "Negócios", icon: Store, words: "empresário empresária empreendedor mentor mentoria loja venda vendas sócio investimento crédito", interests: ["empreendedorismo"], publicPath: "O Sebrae oferece orientação e cursos sem custo para quem tem ou quer abrir um pequeno negócio.", itemIds: ["negocio", "microcredito", "feira"] },
  { id: "tecnologia", label: "Tecnologia", icon: Laptop, words: "programador computador celular site aplicativo informática golpe internet", interests: ["inclusao-digital"], publicPath: "Bibliotecas públicas e telecentros costumam ter computador e internet para usar. Pergunte na sua região.", itemIds: ["celular", "golpes", "logica"] },
  { id: "educacao", label: "Educação", icon: GraduationCap, words: "professor professora aula reforço vestibular enem escola pedagoga leitura", interests: ["educacao"], publicPath: "Quem não terminou os estudos pode voltar pela EJA, na rede pública, sem custo.", itemIds: ["enem-prouni", "eja", "redacao"] },
  { id: "casa", label: "Casa e obra", icon: Hammer, words: "arquiteto arquiteta engenheiro pedreiro reforma elétrica eletricista imóvel moradia", interests: ["moradia"], publicPath: "Pergunte na secretaria de habitação da sua cidade sobre assistência técnica gratuita para moradia.", itemIds: ["moradia"] },
  { id: "beleza", label: "Cabelo e cuidado", icon: Scissors, words: "trancista trança barbeiro cabeleireiro cabeleireira salão crespo cacheado maquiagem", interests: ["cultura", "empreendedorismo"], itemIds: [] },
  { id: "comunicacao", label: "Comunicação e arte", icon: Megaphone, words: "designer fotógrafo fotografia marketing edital produtor cultura música imprensa", interests: ["cultura", "empreendedorismo"], publicPath: "A secretaria de cultura da sua cidade publica editais abertos a artistas e coletivos, com inscrição sem custo.", itemIds: ["cineclube", "feira"] },
];

export const nicheById = Object.fromEntries(niches.map((n) => [n.id, n])) as Record<NicheId, Niche>;

export const partnerTypes: Record<PartnerType, string> = { profissional: "Profissional", empresa: "Empresa", coletivo: "Coletivo" };
