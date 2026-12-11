import type { ActionId } from "@/types";

export interface ActionCopy {
  cta: string;
  /** Nome do registro, usado em títulos e avisos. */
  name: string;
  registered: string;
  submit: string;
  note: string;
  noteHint: string;
  noteRequired: boolean;
  next: string[];
}

export const actions: Record<ActionId, ActionCopy> = {
  inscricao: {
    cta: "Fazer inscrição", name: "Inscrição", registered: "Inscrição registrada", submit: "Enviar inscrição",
    note: "Por que você quer participar?", noteHint: "Opcional. Uma ou duas frases bastam.", noteRequired: false,
    next: ["A equipe confere os dados da inscrição", "A confirmação da vaga chega pelo contato informado", "As atividades começam na data combinada"],
  },
  candidatura: {
    cta: "Quero me candidatar", name: "Candidatura", registered: "Candidatura registrada", submit: "Enviar candidatura",
    note: "Por que esta vaga combina com você?", noteHint: "Fale de algo que você já fez, mesmo fora de um emprego formal.", noteRequired: true,
    next: ["A equipe de seleção lê sua apresentação", "Quem avança recebe um convite para a entrevista", "Todas as pessoas recebem retorno, com ou sem aprovação"],
  },
  agendamento: {
    cta: "Agendar atendimento", name: "Agendamento", registered: "Atendimento agendado", submit: "Confirmar horário",
    note: "Algo que a equipe precisa saber antes?", noteHint: "Opcional. Não precisa contar detalhes íntimos aqui.", noteRequired: false,
    next: ["A equipe confirma o horário pelo contato informado", "Um dia antes, chega um lembrete", "Se não puder ir, cancele para liberar a vaga"],
  },
  participacao: {
    cta: "Quero participar", name: "Participação", registered: "Participação registrada", submit: "Confirmar participação",
    note: "Quer deixar um recado para quem organiza?", noteHint: "Opcional.", noteRequired: false,
    next: ["Quem organiza recebe seu nome", "O ponto de encontro chega pelo contato informado", "Depois, é só aparecer no dia"],
  },
};
