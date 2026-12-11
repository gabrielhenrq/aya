import type { AgeGroup, NicheId } from "@/types";

export interface Need {
  id: string;
  label: string;
  advice: string;
  /** Números de `support-channels.ts`. */
  phones: string[];
  itemIds: string[];
  /** Áreas de Apoios que atendem a situação. */
  niches?: NicheId[];
  audiences: AgeGroup[];
}

const grown: AgeGroup[] = ["jovem", "adulto", "idoso"];

/** "Do que você precisa agora?": leva da situação ao telefone real e ao conteúdo certo. */
export const needs: Need[] = [
  { id: "triste", label: "Estou triste ou com medo", advice: "Chame um adulto em quem você confia e conte o que aconteceu. Pedir ajuda é sempre certo.", phones: ["188", "100"], itemIds: ["emocoes", "rede-confianca"], audiences: ["crianca"] },
  { id: "machucaram", label: "Alguém me machucou ou me ofendeu", advice: "Saia de perto e conte para um adulto agora. A culpa não é sua. Se o primeiro não ajudar, conte para outro. O Disque 100 também escuta crianças.", phones: ["100", "190"], itemIds: ["rede-confianca", "cabelo"], audiences: ["crianca"] },
  { id: "doente", label: "Não estou bem de saúde", advice: "Mostre a um adulto onde dói e conte desde quando. Se for algo grave, ele deve ligar para o SAMU.", phones: ["192"], itemIds: ["vacina"], audiences: ["crianca"] },
  { id: "conversar", label: "Preciso conversar com alguém", advice: "Se está difícil agora, ligue para o CVV: é gratuito, sigiloso e atende a qualquer hora. Para continuar cuidando, veja os atendimentos ao lado.", phones: ["188"], itemIds: ["psicologia", "escuta", "cuidadores"], niches: ["psicologia"], audiences: grown },
  { id: "racismo", label: "Sofri racismo", advice: "Racismo é crime, e a injúria racial também. Garanta sua segurança, anote o que aconteceu e guarde provas antes de denunciar.", phones: ["100", "190"], itemIds: ["racismo", "juridico", "psicologia"], niches: ["juridico", "psicologia"], audiences: grown },
  { id: "violencia", label: "Estou em situação de violência", advice: "Se há perigo agora, ligue 190. Para orientação, o 180 atende mulheres e o 100 atende qualquer pessoa. Se puder, vá para perto de alguém de confiança.", phones: ["190", "180", "100"], itemIds: ["juridico", "psicologia"], niches: ["juridico", "psicologia"], audiences: grown },
  { id: "renda", label: "Falta comida ou dinheiro em casa", advice: "O CRAS é a porta de entrada: peça atendimento e pergunte por ajuda com alimentos e pelo Cadastro Único. O 121 também orienta.", phones: ["121"], itemIds: ["cras", "bpc", "financas"], niches: ["financas", "carreira"], audiences: grown },
  { id: "saude", label: "Preciso cuidar da saúde", advice: "Para consultas e exames, comece pela unidade básica de saúde do bairro. Em emergência, ligue 192.", phones: ["192", "136"], itemIds: ["saude-negra", "caminhada", "psicologia"], niches: ["saude"], audiences: grown },
  { id: "casa", label: "Tenho um problema com moradia", advice: "Despejo depende de decisão da justiça. Guarde recibos e notificações e procure orientação antes de assinar qualquer papel.", phones: [], itemIds: ["moradia", "juridico"], niches: ["casa", "juridico"], audiences: ["adulto", "idoso"] },
  { id: "beneficio", label: "Quero entender um benefício", advice: "O pedido é sempre gratuito. Deixe o Cadastro Único em dia antes de começar.", phones: ["135", "121"], itemIds: ["bpc", "cras", "direitos-60"], niches: ["juridico"], audiences: ["adulto", "idoso"] },
];
