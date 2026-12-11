import type { AgeGroup, Partner, Session } from "@/types";

const grown: AgeGroup[] = ["jovem", "adulto", "idoso"];
const at = (weekday: number, time: string): Session => ({ weekday, time });

/** Quem atende das duas formas ganha a pergunta "como você prefere?" no pedido. */
const withModes = (p: Partner): Partner =>
  p.modes.length < 2 ? p : {
    ...p,
    choices: { label: "Como você prefere conversar?", options: [{ name: "Online", detail: "Chamada de vídeo ou telefone" }, { name: "Presencial", detail: p.place ?? "No local combinado" }] },
  };

/**
 * DADOS DE DEMONSTRAÇÃO. Pessoas, empresas, bairros, preços e horários são fictícios.
 * Na integração com o Supabase, esta lista vira a tabela `partners`, só com cadastros conferidos.
 */
const list: Partner[] = [
  // Jurídico
  {
    id: "helena-batista", title: "Helena Batista", type: "profissional", niche: "juridico", role: "Advogada trabalhista",
    summary: "Explica o que você tem a receber e o que fazer antes de assinar qualquer papel.",
    helps: ["Fui demitida e não recebi tudo", "Trabalho sem carteira assinada", "Sofri assédio ou racismo no trabalho"],
    modes: ["Online", "Presencial"], place: "Centro, perto do terminal", audiences: grown, minAge: 16, sessions: [at(2, "18:00"), at(4, "12:00")], weeks: 2,
    first: "Trinta minutos para ouvir o que aconteceu, ver os documentos e explicar os caminhos possíveis.", bring: ["Contracheques e mensagens da empresa", "Carteira de trabalho digital aberta no celular"], access: ["Atende por áudio, para quem prefere não escrever"],
  },
  {
    id: "raizes-advocacia", title: "Raízes Advocacia Popular", type: "empresa", niche: "juridico", role: "Escritório de família e moradia",
    summary: "Uma equipe para pensão, guarda, divórcio, inventário e problemas com a casa.",
    helps: ["Preciso pedir pensão", "Quero regularizar a guarda do meu filho", "Estão me pressionando para sair da casa"],
    modes: ["Presencial"], place: "Rua do mercado, sala 12", audiences: ["adulto", "idoso"], sessions: [at(1, "9:00"), at(3, "14:00"), at(5, "9:00")], weeks: 2,
    first: "Uma advogada ouve o caso e entrega, por escrito, os próximos passos e os documentos que faltam.", bring: ["Documento com foto", "Certidões e papéis da casa, se tiver"], access: ["Entrada sem degrau", "Espaço para crianças"],
  },
  {
    id: "davi-sales", title: "Davi Sales", type: "profissional", niche: "juridico", role: "Advogado de direitos raciais e do consumidor",
    summary: "Acompanha casos de racismo em lojas, escolas e redes sociais, e cobranças indevidas.",
    helps: ["Sofri racismo e quero denunciar", "Fui seguido ou acusado em uma loja", "Estão me cobrando uma dívida que não é minha"],
    modes: ["Online"], audiences: grown, minAge: 16, sessions: [at(3, "19:00"), at(6, "10:00")], weeks: 2,
    first: "Você conta no seu ritmo. Ele ajuda a organizar provas e explica o que muda entre denunciar e processar.", bring: ["Prints, fotos e nomes de testemunhas"],
  },

  // Psicologia
  {
    id: "amara-nascimento", title: "Amara Nascimento", type: "profissional", niche: "psicologia", role: "Psicóloga clínica",
    summary: "Escuta para ansiedade, luto e os efeitos do racismo no dia a dia.",
    helps: ["Não consigo dormir de preocupação", "Perdi alguém e não sei seguir", "O racismo está me adoecendo"],
    modes: ["Online"], audiences: grown, minAge: 16, sessions: [at(1, "19:00"), at(4, "19:00")], weeks: 2,
    first: "Cinquenta minutos para se conhecer. Você não precisa contar tudo e pode decidir depois se quer continuar.",
  },
  {
    id: "joao-pedro-lima", title: "João Pedro Lima", type: "profissional", niche: "psicologia", role: "Psicólogo de adolescentes e jovens",
    summary: "Conversa direta sobre pressão na escola, família, autoestima e escolha de carreira.",
    helps: ["Estou muito ansioso com o Enem", "Brigo muito em casa", "Não gosto do que vejo no espelho"],
    modes: ["Online", "Presencial"], place: "Centro de juventude, sala 3", audiences: ["jovem"], sessions: [at(2, "16:00"), at(5, "17:00")], weeks: 2,
    first: "Uma conversa para entender o que está pesando. Quem tem menos de 18 anos participa com autorização de um responsável.",
  },
  {
    id: "casa-do-colo", title: "Casa do Colo", type: "coletivo", niche: "psicologia", role: "Psicólogas para mães e cuidadoras",
    summary: "Atendimento individual e em dupla para quem cuida de todo mundo e quase nunca é cuidada.",
    helps: ["Estou esgotada de cuidar", "Tive bebê e não me sinto bem", "Cuido de um parente doente"],
    modes: ["Presencial", "Online"], place: "Casa amarela ao lado da creche", audiences: ["adulto", "idoso"], sessions: [at(3, "10:00"), at(6, "9:00")], weeks: 2,
    first: "Duas profissionais recebem você e montam juntas um plano de cuidado possível para a sua rotina.", access: ["Espaço para crianças durante o atendimento", "Entrada sem degrau"],
  },

  // Saúde
  {
    id: "luiza-ferraz", title: "Luiza Ferraz", type: "profissional", niche: "saude", role: "Nutricionista",
    summary: "Comida de verdade, com o que cabe no bolso, para pressão alta, diabetes e anemia.",
    helps: ["Descobri que tenho pressão alta", "Quero comer melhor gastando pouco", "Tenho doença falciforme e não sei o que comer"],
    modes: ["Online"], audiences: grown, minAge: 18, sessions: [at(2, "11:00"), at(4, "17:00")], weeks: 2,
    first: "Você conta como é sua semana. Ela ajusta o que já existe na sua cozinha, sem dieta pronta.", bring: ["Exames recentes, se tiver"],
  },
  {
    id: "clinica-passo-leve", title: "Clínica Passo Leve", type: "empresa", niche: "saude", role: "Fisioterapia e movimento",
    summary: "Dor nas costas, recuperação de queda e exercícios para ganhar firmeza.",
    helps: ["Sinto dor nas costas por causa do trabalho", "Caí e fiquei com medo de andar", "Preciso de fisioterapia em casa"],
    modes: ["Presencial"], place: "Avenida do posto, térreo", audiences: ["adulto", "idoso"], sessions: [at(1, "8:00"), at(3, "8:00"), at(5, "15:00")], weeks: 2,
    first: "Avaliação de movimento e uma folha com três exercícios para começar em casa.", bring: ["Roupa confortável", "Pedido médico, se tiver"], access: ["Entrada sem degrau", "Banheiro adaptado"],
  },

  // Contas e impostos
  {
    id: "marcos-vinicius-rocha", title: "Marcos Vinícius Rocha", type: "profissional", niche: "financas", role: "Contador de pequenos negócios",
    summary: "Abre o MEI com você, coloca os boletos em dia e explica a declaração anual.",
    helps: ["Quero abrir meu MEI", "Estou com o DAS atrasado", "Preciso emitir nota fiscal"],
    modes: ["Online"], price: "Primeira conversa sem custo, depois R$ 60 por mês", free: true, audiences: grown, minAge: 18, sessions: [at(1, "18:30"), at(4, "18:30")], weeks: 2,
    first: "Em quarenta minutos, ele olha sua situação e diz o que resolver primeiro.", bring: ["Conta gov.br ativa"],
  },
  {
    id: "conta-junto", title: "Conta Junto", type: "coletivo", niche: "financas", role: "Educadoras financeiras",
    summary: "Ajuda a sair do vermelho sem julgamento, com um plano que cabe na sua renda.",
    helps: ["Devo no cartão e não sei por onde começar", "Minha renda muda todo mês", "Quero guardar um pouco"],
    modes: ["Online", "Presencial"], place: "Associação de moradores, sala 2", price: "Sem custo", free: true, audiences: grown, minAge: 16, sessions: [at(3, "19:00"), at(6, "14:00")], weeks: 2,
    first: "Vocês listam juntos o que entra e o que sai e escolhem uma dívida para atacar primeiro.", bring: ["Faturas e boletos em aberto"],
  },

  // Carreira
  {
    id: "renata-alves-rh", title: "Renata Alves", type: "profissional", niche: "carreira", role: "Recrutadora",
    summary: "Revisa currículo e treina entrevista com quem já esteve dos dois lados da mesa.",
    helps: ["Mando currículo e ninguém chama", "Travo na entrevista", "Quero mudar de área depois dos 40"],
    modes: ["Online"], price: "Sem custo", free: true, audiences: grown, minAge: 16, sessions: [at(2, "19:30"), at(6, "9:00")], weeks: 2,
    first: "Ela lê seu currículo antes e já começa pelos dois pontos que mais fazem diferença.", bring: ["Currículo, mesmo que antigo"],
  },
  {
    id: "grupo-baoba", title: "Grupo Baobá Alimentos", type: "empresa", niche: "carreira", role: "Empresa que contrata e forma",
    summary: "Conversa com a equipe de pessoas sobre vagas de entrada, sem exigir experiência.",
    helps: ["Procuro meu primeiro emprego", "Quero saber como é trabalhar em uma indústria", "Preciso de um trabalho com horário fixo"],
    modes: ["Presencial", "Online"], place: "Portaria 2 da fábrica", price: "Sem custo", free: true, audiences: ["jovem", "adulto"], minAge: 16, sessions: [at(4, "10:00")], weeks: 3,
    first: "Um encontro em grupo pequeno com visita à fábrica e tempo para perguntas.", bring: ["Documento com foto", "Sapato fechado para a visita"],
  },

  // Negócios
  {
    id: "ivone-carvalho", title: "Ivone Carvalho", type: "profissional", niche: "negocios", role: "Empresária do ramo de alimentação",
    summary: "Começou vendendo marmita e hoje tem três cozinhas. Ajuda quem está no começo.",
    helps: ["Não sei quanto cobrar", "Vendo comida em casa e quero crescer", "Tenho medo de largar o emprego"],
    modes: ["Online", "Presencial"], place: "Cozinha central, no bairro", price: "Sem custo", free: true, audiences: ["jovem", "adulto", "idoso"], minAge: 18, sessions: [at(1, "15:00"), at(5, "15:00")], weeks: 2,
    first: "Vocês fazem juntas a conta de um produto: quanto custa, quanto sobra e quanto cobrar.", bring: ["Lista do que você compra para produzir"],
  },
  {
    id: "rede-quilombo-negocios", title: "Rede Quilombo de Negócios", type: "coletivo", niche: "negocios", role: "Grupo de empresárias e empresários negros",
    summary: "Liga você a fornecedores, clientes e gente do mesmo ramo que já passou pelo que você está passando.",
    helps: ["Preciso de fornecedor mais barato", "Quero vender para empresas", "Procuro sócio ou parceria"],
    modes: ["Presencial"], place: "Galpão cultural, primeiro andar", price: "Sem custo", free: true, audiences: ["adulto", "idoso", "jovem"], minAge: 18, sessions: [at(2, "8:30")], weeks: 3,
    first: "Café de apresentação: cada pessoa conta o que faz e o que precisa. Você sai com pelo menos dois contatos.", access: ["Entrada sem degrau"],
  },
  {
    id: "otavio-mendes", title: "Otávio Mendes", type: "profissional", niche: "negocios", role: "Consultor de crédito e planejamento",
    summary: "Compara linhas de crédito e mostra se vale mesmo a pena pegar dinheiro agora.",
    helps: ["O banco negou meu empréstimo", "Preciso comprar uma máquina", "Não entendo os juros do contrato"],
    modes: ["Online"], price: "R$ 40 por conversa", audiences: ["adulto", "idoso"], sessions: [at(3, "20:00")], weeks: 3,
    first: "Ele lê a proposta com você e traduz cada número em dinheiro por mês.", bring: ["Proposta ou contrato de crédito"],
  },

  // Tecnologia
  {
    id: "sabrina-dias", title: "Sabrina Dias", type: "profissional", niche: "tecnologia", role: "Desenvolvedora de sites",
    summary: "Coloca seu negócio na internet com uma página simples, que você mesma consegue atualizar.",
    helps: ["Meu negócio não aparece na busca", "Quero um site simples", "Quero trabalhar com programação"],
    modes: ["Online"], price: "Orientação sem custo, site a partir de R$ 350", free: true, audiences: ["jovem", "adulto", "idoso"], minAge: 16, sessions: [at(2, "20:00"), at(6, "11:00")], weeks: 2,
    first: "Ela pergunta o que seu cliente precisa achar e desenha a página na hora, com você vendo a tela.",
  },
  {
    id: "conserta-ai", title: "Conserta Aí", type: "empresa", niche: "tecnologia", role: "Assistência técnica e aula de celular",
    summary: "Conserto com preço combinado antes e paciência para ensinar a usar.",
    helps: ["Meu celular quebrou", "Caí em um golpe pelo celular", "Não sei usar o aplicativo do banco"],
    modes: ["Presencial"], place: "Box 14 da galeria", price: "Avaliação sem custo, conserto com orçamento", free: true, audiences: grown, sessions: [at(1, "10:00"), at(4, "10:00")], weeks: 2,
    first: "Você mostra o problema. Se for dúvida de uso, resolve ali mesmo, sem cobrar.", bring: ["O aparelho e o carregador"], access: ["Atendimento com letra grande na tela"],
  },

  // Educação
  {
    id: "teresa-moura", title: "Teresa Moura", type: "profissional", niche: "educacao", role: "Psicopedagoga",
    summary: "Para crianças e jovens com dificuldade de ler, se concentrar ou gostar da escola.",
    helps: ["Meu filho não está aprendendo a ler", "A escola diz que ele não para quieto", "Tenho dificuldade para estudar"],
    modes: ["Presencial", "Online"], place: "Biblioteca comunitária", price: "Primeira conversa sem custo, depois R$ 45", free: true, audiences: grown, sessions: [at(3, "9:00"), at(5, "14:00")], weeks: 2,
    first: "A primeira conversa é com a família, para entender a história. A criança entra no segundo encontro.", bring: ["Caderno e bilhetes da escola"],
  },
  {
    id: "cursinho-griot", title: "Cursinho Griô", type: "coletivo", niche: "educacao", role: "Professoras e professores voluntários",
    summary: "Plantão de dúvidas de matemática, redação e ciências para Enem, vestibular e EJA.",
    helps: ["Não entendo matemática", "Preciso que corrijam minha redação", "Estou voltando a estudar depois de anos"],
    modes: ["Online"], price: "Sem custo", free: true, audiences: grown, sessions: [at(2, "19:00"), at(4, "19:00"), at(6, "9:00")], weeks: 2,
    first: "Você manda a dúvida antes e já encontra quem ensina aquela matéria.", bring: ["Uma foto do exercício ou da redação"],
  },

  // Casa e obra
  {
    id: "nadia-teles", title: "Nádia Teles", type: "profissional", niche: "casa", role: "Arquiteta popular",
    summary: "Melhora a casa em etapas, começando pelo que traz risco ou umidade.",
    helps: ["Minha parede está mofando", "Quero construir em cima da laje", "Preciso adaptar o banheiro para um idoso"],
    modes: ["Presencial", "Online"], place: "Visita na sua casa", price: "Primeira visita sem custo, projeto a combinar", free: true, audiences: ["adulto", "idoso"], sessions: [at(2, "9:00"), at(6, "9:00")], weeks: 2,
    first: "Ela olha a casa, mede o essencial e deixa uma lista do que fazer primeiro, com custo aproximado.", bring: ["Fotos do problema"],
  },
  {
    id: "obra-certa", title: "Obra Certa", type: "empresa", niche: "casa", role: "Elétrica e hidráulica",
    summary: "Equipe de mulheres do bairro para consertos, com orçamento por escrito.",
    helps: ["A luz cai toda hora", "Tenho um vazamento", "Minha conta de água veio muito alta"],
    modes: ["Presencial"], place: "Visita na sua casa", price: "Orçamento sem custo, desconto para renda até dois salários", free: true, audiences: ["adulto", "idoso"], sessions: [at(1, "8:00"), at(3, "8:00"), at(5, "8:00")], weeks: 1,
    first: "Uma profissional avalia e explica o conserto. Nada começa sem você aprovar o valor.",
  },

  // Cabelo e cuidado
  {
    id: "trancas-da-kehinde", title: "Tranças da Kehinde", type: "empresa", niche: "beleza", role: "Trancista e formadora",
    summary: "Penteados afro, cuidado do couro cabeludo e aula para quem quer viver de trança.",
    helps: ["Quero passar pela transição capilar", "Tenho uma entrevista e quero me arrumar", "Quero aprender a trançar para trabalhar"],
    modes: ["Presencial"], place: "Salão na rua da feira", price: "A partir de R$ 50, aula aberta sem custo no sábado", free: true, audiences: ["jovem", "adulto", "idoso"], sessions: [at(4, "13:00"), at(6, "8:00")], weeks: 2,
    first: "Conversa sobre seu cabelo, sua rotina e quanto tempo você quer gastar com ele.",
  },
  {
    id: "barbearia-linha-fina", title: "Barbearia Linha Fina", type: "empresa", niche: "beleza", role: "Barbearia e curso de corte",
    summary: "Corte para cabelo crespo e vaga de modelo, sem pagar, nas aulas do curso.",
    helps: ["Quero cortar o cabelo sem gastar", "Quero ser barbeiro", "Preciso me arrumar para uma ocasião importante"],
    modes: ["Presencial"], place: "Esquina da praça", price: "R$ 25, ou sem custo como modelo", free: true, audiences: ["jovem", "adulto", "idoso"], sessions: [at(2, "14:00"), at(3, "14:00")], weeks: 2,
    first: "Na aula, quem corta é aluno com professor ao lado. Leva cerca de uma hora.",
  },

  // Comunicação e arte
  {
    id: "estudio-cores-vivas", title: "Estúdio Cores Vivas", type: "empresa", niche: "comunicacao", role: "Design e foto para pequenos negócios",
    summary: "Marca, cardápio e fotos de produto para quem vende no bairro e na internet.",
    helps: ["Minhas fotos não ajudam a vender", "Preciso de uma marca", "Quero divulgar meu trabalho nas redes"],
    modes: ["Presencial", "Online"], place: "Estúdio no galpão cultural", price: "Uma conversa sem custo, pacote a partir de R$ 120", free: true, audiences: ["jovem", "adulto", "idoso"], minAge: 16, sessions: [at(3, "15:00"), at(5, "10:00")], weeks: 2,
    first: "Leve um produto: vocês fazem três fotos com o seu próprio celular e comparam.", bring: ["Um produto ou amostra do seu trabalho"],
  },
  {
    id: "caio-ribeiro", title: "Caio Ribeiro", type: "profissional", niche: "comunicacao", role: "Produtor cultural",
    summary: "Ajuda artistas e coletivos a escrever projeto, montar orçamento e disputar edital.",
    helps: ["Nunca me inscrevi em um edital", "Preciso montar meu portfólio", "Quero fazer um evento no bairro"],
    modes: ["Online"], price: "Sem custo", free: true, audiences: ["jovem", "adulto", "idoso"], minAge: 16, sessions: [at(1, "20:00"), at(4, "20:00")], weeks: 2,
    first: "Você conta sua ideia em cinco minutos e ele transforma em um resumo de projeto junto com você.",
  },
];

export const partners = list.map(withModes);
export const partnerById = new Map(partners.map((p) => [p.id, p]));
