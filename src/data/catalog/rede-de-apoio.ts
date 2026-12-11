import type { CatalogItem } from "@/types";
import { quiz, step } from "./build";

export const redeDeApoio: CatalogItem[] = [
  // Crianças
  {
    id: "vacina", title: "Carteira de vacinação em dia", summary: "Confira com seu responsável o que já foi tomado e o que falta.",
    pillar: "rede-de-apoio", kind: "Guia", format: "Com responsável", effort: "3 etapas", audiences: ["crianca"], interests: ["saude"],
    steps: [
      step("Encontrar a carteira", "Procure junto com seu responsável. Se ela sumiu, o posto de saúde pode ajudar a recuperar as informações."),
      step("Conferir as datas", "Veja se tem algum espaço em branco. Cada vacina ensina o corpo a se defender de uma doença.",
        quiz("O que a vacina faz?", ["Ensina o corpo a se defender", "Deixa a gente mais alto", "Cura na hora"], 0, "O corpo treina antes. Se a doença aparecer, ele já sabe o que fazer.")),
      step("Ir ao posto de saúde", "As vacinas do calendário são gratuitas no SUS. Leve a carteira e, se quiser, um brinquedo para dar coragem."),
    ],
  },
  {
    id: "emocoes", title: "Como estou me sentindo hoje?", summary: "Dê nome ao que você sente e descubra formas de se acalmar.",
    pillar: "rede-de-apoio", kind: "Missão", format: "Em casa", effort: "3 etapas", audiences: ["crianca"], interests: ["saude"],
    steps: [
      step("Dar nome", "Alegria, raiva, medo, tristeza, vergonha. Nenhuma é errada. Qual apareceu hoje? Em que parte do corpo você sentiu?"),
      step("Respirar com a mão", "Passe o dedo pelo contorno da sua mão. Subiu, puxe o ar. Desceu, solte. Faça os cinco dedos."),
      step("Contar para alguém", "Escolha um adulto de confiança e diga: hoje eu me senti assim porque... Se o primeiro não ouvir, conte para outro."),
    ],
  },
  {
    id: "rede-confianca", title: "Minha rede de confiança", summary: "Saiba a quem pedir ajuda em casa, na escola e na rua.",
    pillar: "rede-de-apoio", kind: "Missão", format: "Com responsável", effort: "3 etapas", audiences: ["crianca"], interests: ["saude", "comunidade"],
    steps: [
      step("Desenhar a sua mão", "Escreva em cada dedo o nome de um adulto em quem você confia. Tente ter alguém da família e alguém da escola."),
      step("Saber quando pedir ajuda", "Se alguém machucar você, ofender sua cor ou seu cabelo, ou pedir um segredo que dá medo, conte para um desses adultos.",
        quiz("Um segredo que deixa você com medo...", ["Precisa ser guardado", "Pode e deve ser contado", "É uma brincadeira"], 1, "Segredo bom é festa surpresa. Segredo que assusta é para contar.")),
      step("Guardar um número", "O Disque 100 é gratuito e atende crianças. Anote junto com o telefone do seu responsável."),
    ],
  },
  {
    id: "cabelo", title: "Meu cabelo, minha coroa", summary: "Uma atividade em família sobre cuidado, penteados e orgulho.",
    pillar: "rede-de-apoio", kind: "Missão", format: "Com responsável", effort: "3 etapas", audiences: ["crianca"], interests: ["cultura", "saude"],
    steps: [
      step("Ouvir uma história de família", "Pergunte a alguém mais velho como cuidavam do cabelo quando era criança. Quem penteava? Doía? Tinha música?"),
      step("Cuidar com calma", "Cabelo crespo gosta de água, creme e tempo. Comece a desembaraçar pelas pontas e vá subindo."),
      step("Fazer um retrato", "Desenhe ou tire uma foto do penteado de que você mais gosta. Escreva embaixo três palavras sobre você."),
    ],
  },

  // Saúde
  {
    id: "saude-negra", title: "Saúde da população negra: o que perguntar na consulta", summary: "Pressão alta, diabetes e doença falciforme: como se preparar para o atendimento.",
    pillar: "rede-de-apoio", kind: "Guia", format: "Online", effort: "20 min", audiences: ["adulto", "idoso", "jovem"], interests: ["saude", "direitos"],
    steps: [
      step("Conhecer o histórico da família", "Pergunte a parentes sobre pressão alta, diabetes, problemas nos rins e doença falciforme. Anote quem teve e com que idade."),
      step("Anotar as perguntas", "Leve por escrito: com que frequência preciso medir a pressão? Quais exames fazer este ano? Devo investigar o traço falciforme?",
        quiz("Qual exame pode identificar a doença falciforme logo no nascimento?", ["Teste do pezinho", "Raio X", "Teste da orelhinha"], 0, "O teste do pezinho faz essa triagem. Adultos podem investigar com um exame de sangue pedido na consulta.")),
      step("Marcar a consulta", "Procure a unidade básica de saúde mais próxima, com documento e cartão do SUS. Confira se o campo raça/cor foi preenchido como você se declara."),
      step("Registrar um mau atendimento", "Se sua dor foi ignorada ou você sofreu discriminação, registre na ouvidoria do SUS pelo 136."),
    ],
  },
  {
    id: "psicologia", title: "Atendimento psicológico individual", summary: "Conversa individual com profissionais atentos às questões raciais.",
    pillar: "rede-de-apoio", kind: "Atendimento", format: "Online", effort: "50 min", audiences: ["jovem", "adulto", "idoso"], minAge: 16, interests: ["saude"], org: "Clínica Escuta Aberta",
    action: "agendamento", sessions: [{ weekday: 1, time: "18:00" }, { weekday: 3, time: "12:00" }, { weekday: 5, time: "9:00" }], weeks: 2,
    choices: { label: "Como você prefere o atendimento?", options: [{ name: "Vídeo", detail: "Link enviado uma hora antes" }, { name: "Telefone", detail: "A equipe liga para você" }] },
    offers: ["Sigilo garantido pela profissão", "Encaminhamento para o SUS quando for o caso"],
    steps: [
      step("Escolher um lugar reservado", "Um quarto, o carro parado ou um banco de praça. Fones de ouvido ajudam."),
      step("Ter a primeira conversa", "Você não precisa contar tudo. Pode começar por como tem dormido e o que mudou nos últimos meses."),
      step("Decidir como continuar", "Se não se sentiu à vontade, peça para trocar de profissional. Isso é comum e não ofende ninguém."),
    ],
  },
  {
    id: "escuta", title: "Roda de escuta e saúde mental", summary: "Encontro em grupo para falar de ansiedade, estudo, trabalho e racismo.",
    pillar: "rede-de-apoio", kind: "Encontro", format: "Presencial", effort: "Semanal", audiences: ["jovem", "adulto"], interests: ["saude", "comunidade"], org: "Clínica Escuta Aberta", place: "Centro comunitário, sala 4",
    action: "participacao", sessions: [{ weekday: 4, time: "18:30" }], weeks: 3, offers: ["Mediação de duas psicólogas", "Quem preferir pode só ouvir"],
    steps: [
      step("Conhecer os combinados", "O que se conta na roda fica na roda. Ninguém interrompe e ninguém é obrigado a falar."),
      step("Ir ao primeiro encontro", "Chegue dez minutos antes para conhecer o espaço. Pode levar alguém de confiança."),
      step("Perceber o que mudou", "Depois de três encontros, anote o que ficou mais leve e o que ainda pede um atendimento individual."),
    ],
  },
  {
    id: "caminhada", title: "Caminhada e movimento em grupo", summary: "Exercício leve pela manhã, com acompanhamento e boa conversa.",
    pillar: "rede-de-apoio", kind: "Encontro", format: "Presencial", effort: "2 vezes por semana", audiences: ["idoso"], interests: ["saude", "comunidade"], org: "Grupo Passo Firme", place: "Portão principal do parque",
    action: "participacao", sessions: [{ weekday: 2, time: "7:30" }, { weekday: 5, time: "7:30" }], weeks: 2, offers: ["Educadora física no local", "Medição de pressão antes de começar"], requirements: ["Roupa confortável e garrafa de água"],
    steps: [
      step("Falar com sua equipe de saúde", "Conte que vai começar a caminhar e pergunte se existe algum cuidado para o seu caso."),
      step("Ir ao primeiro encontro", "Tome café antes e siga seus remédios como de costume. Comece com 15 minutos."),
      step("Manter o ritmo", "Combine com alguém do grupo. Se sentir dor no peito, tontura ou falta de ar, pare e peça ajuda."),
    ],
  },

  // Direitos e assistência
  {
    id: "racismo", title: "Sofri racismo: o que fazer", summary: "Como se proteger, guardar provas, denunciar e cuidar de você depois.",
    pillar: "rede-de-apoio", kind: "Guia", format: "Online", effort: "15 min", audiences: ["jovem", "adulto", "idoso"], interests: ["direitos", "saude"],
    steps: [
      step("Ficar em segurança", "Saia de perto se houver risco. Em perigo imediato, ligue 190. Chame alguém para ficar com você."),
      step("Guardar provas", "Anote data, hora, local e as palavras usadas. Peça o contato de testemunhas. Na internet, salve a tela com o endereço da página e a data.",
        quiz("Injúria racial, como uma ofensa pela cor da pele, é...", ["Só falta de educação", "Crime equiparado ao racismo", "Assunto apenas para a empresa"], 1, "Desde 2023, a lei trata a injúria racial como racismo: não cabe fiança e o crime não prescreve.")),
      step("Denunciar", "Registre boletim de ocorrência em uma delegacia e peça que conste a motivação racial. O Disque 100 recebe denúncias e orienta."),
      step("Buscar apoio", "A Defensoria Pública orienta sem custo quem não pode pagar. Cuidar do que você sentiu também importa: procure alguém para conversar."),
    ],
  },
  {
    id: "trabalho-direitos", title: "Direitos no trabalho: confira seu contracheque", summary: "Registro, FGTS e o que muda para aprendiz e estagiário.",
    pillar: "rede-de-apoio", kind: "Guia", format: "Online", effort: "20 min", audiences: ["jovem", "adulto"], interests: ["direitos", "primeiro-emprego", "desenvolvimento-profissional"],
    steps: [
      step("Conferir o registro", "Abra o aplicativo Carteira de Trabalho Digital. O contrato precisa aparecer com a data e o salário certos."),
      step("Ler o contracheque", "Veja salário, descontos e depósito do FGTS, que é de 8% para quem tem carteira assinada e 2% para aprendiz.",
        quiz("O FGTS é descontado do seu salário?", ["Sim, todo mês", "Não, quem paga é a empresa", "Só nas férias"], 1, "O depósito é obrigação da empresa. Se aparecer como desconto, peça explicação por escrito.")),
      step("Saber as diferenças", "Estágio não tem carteira assinada, mas tem limite de horas e recesso. Quem tem menos de 18 anos não pode trabalhar à noite."),
      step("Pedir ajuda", "Guarde mensagens e recibos. O sindicato e o Ministério do Trabalho orientam sem custo."),
    ],
  },
  {
    id: "cras", title: "Como acessar o CRAS e o Cadastro Único", summary: "O que levar, o que perguntar e quais benefícios dependem do cadastro.",
    pillar: "rede-de-apoio", kind: "Guia", format: "Online", effort: "15 min", audiences: ["adulto", "idoso"], interests: ["assistencia-social", "direitos"],
    steps: [
      step("Entender para que serve", "O Cadastro Único é a porta para Bolsa Família, BPC e tarifa social de energia. Em geral, é para famílias com renda de até meio salário mínimo por pessoa.",
        quiz("De quanto em quanto tempo o cadastro precisa ser atualizado?", ["Todo mês", "No máximo a cada dois anos", "Nunca"], 1, "Atualize também quando mudar endereço, renda ou quem mora na casa.")),
      step("Reunir documentos", "CPF ou título de eleitor de quem responde pela família, um documento de cada pessoa da casa e comprovante de endereço."),
      step("Ir ao CRAS", "Procure o CRAS da sua região ou ligue 121 para se informar. Pergunte se precisa agendar."),
      step("Acompanhar o resultado", "Peça o comprovante com o número NIS e anote o nome de quem atendeu. O cadastro não garante benefício automático."),
    ],
  },
  {
    id: "moradia", title: "Orientação sobre moradia e regularização", summary: "Tire dúvidas sobre aluguel, posse, despejo e documento do imóvel.",
    pillar: "rede-de-apoio", kind: "Atendimento", format: "Presencial", effort: "40 min", audiences: ["adulto", "idoso"], interests: ["moradia", "direitos"], org: "Escritório Popular Chão Nosso", place: "Sede da associação de moradores",
    action: "agendamento", sessions: [{ weekday: 2, time: "9:00" }, { weekday: 4, time: "14:00" }], weeks: 2,
    choices: { label: "Qual é o assunto?", options: [{ name: "Aluguel", detail: "Contrato, reajuste ou atraso" }, { name: "Ameaça de despejo", detail: "Notificação ou pressão para sair" }, { name: "Documento do imóvel", detail: "Escritura, posse e regularização" }] },
    offers: ["Conversa com advogada e arquiteto", "Lista dos próximos passos por escrito"], requirements: ["Documento com foto", "Contrato, contas ou carnês no seu nome"],
    steps: [
      step("Descrever a situação", "Escreva em poucas linhas: há quanto tempo mora, se paga aluguel e o que aconteceu. Isso acelera o atendimento."),
      step("Separar documentos", "Contas antigas, recibos, fotos e cartas ajudam a provar o tempo de moradia."),
      step("Saber o que não pode", "O dono do imóvel não pode tirar você à força: despejo depende de decisão da justiça. Trocar a fechadura ou cortar a água para pressionar também é irregular."),
    ],
  },
  {
    id: "juridico", title: "Plantão de orientação jurídica", summary: "Família, consumo e discriminação, explicados sem juridiquês.",
    pillar: "rede-de-apoio", kind: "Atendimento", format: "Híbrido", effort: "30 min", audiences: ["jovem", "adulto", "idoso"], minAge: 18, interests: ["direitos"], org: "Coletivo Voz e Lei", place: "Centro comunitário ou chamada de vídeo",
    action: "agendamento", sessions: [{ weekday: 3, time: "18:00" }, { weekday: 6, time: "10:00" }], weeks: 2,
    choices: { label: "Assunto principal", options: [{ name: "Família", detail: "Pensão, guarda e divórcio" }, { name: "Discriminação", detail: "Racismo, trabalho e atendimento" }, { name: "Dívidas e consumo", detail: "Cobrança indevida e negociação" }] },
    steps: [
      step("Organizar os fatos", "Anote em ordem o que aconteceu, com datas. Leve mensagens e papéis, mesmo os que parecem pouco importantes."),
      step("Fazer o atendimento", "Pergunte três coisas: quais são minhas opções, quanto tempo leva e quanto pode custar."),
      step("Dar o próximo passo", "Se precisar entrar na justiça, a Defensoria Pública atende sem custo quem não pode pagar."),
    ],
  },
  {
    id: "cuidadores", title: "Roda de quem cuida", summary: "Para mães, pais, avós e cuidadores trocarem apoio. Com espaço para crianças.",
    pillar: "rede-de-apoio", kind: "Encontro", format: "Presencial", effort: "Semanal", audiences: ["adulto", "idoso"], interests: ["saude", "comunidade", "assistencia-social"], org: "Associação Colo de Vó", place: "Creche comunitária, entrada lateral",
    action: "participacao", sessions: [{ weekday: 6, time: "15:00" }], weeks: 2, offers: ["Recreação para crianças durante a conversa", "Lanche coletivo"],
    steps: [
      step("Reconhecer o cansaço", "Cuidar de alguém é trabalho. Anote quantas horas por dia você passa cuidando e quantas são só suas."),
      step("Participar da roda", "Leve uma pergunta prática. Alguém ali provavelmente já passou por isso."),
      step("Dividir uma tarefa", "Escolha uma tarefa da semana e combine com outra pessoa. Comece por uma só."),
    ],
  },
  {
    id: "direitos-60", title: "Direitos a partir dos 60 anos", summary: "Prioridade no atendimento, transporte e cultura em linguagem simples.",
    pillar: "rede-de-apoio", kind: "Guia", format: "Online", effort: "20 min", audiences: ["idoso"], interests: ["direitos", "assistencia-social"],
    steps: [
      step("Conhecer os direitos", "Aos 60 anos você tem prioridade em filas, meia-entrada em eventos culturais e proteção contra maus-tratos. Aos 80, prioridade especial.",
        quiz("A partir de que idade o ônibus urbano gratuito é garantido em todo o Brasil?", ["60 anos", "65 anos", "70 anos"], 1, "Algumas cidades liberam aos 60. Vale perguntar na sua.")),
      step("Conferir os documentos", "Para a prioridade, um documento com foto costuma bastar. Em viagens entre estados, pergunte na empresa sobre as vagas gratuitas para renda de até dois salários mínimos."),
      step("Exigir respeito", "Se um direito for negado, peça o nome da pessoa e a explicação por escrito. O Disque 100 recebe denúncias de violência e abandono."),
    ],
  },
  {
    id: "bpc", title: "BPC: quem pode pedir e como", summary: "Um salário mínimo por mês para pessoas de 65 anos ou mais, ou com deficiência, e baixa renda.",
    pillar: "rede-de-apoio", kind: "Guia", format: "Online", effort: "20 min", audiences: ["idoso", "adulto"], interests: ["assistencia-social", "direitos"],
    steps: [
      step("Saber quem tem direito", "Pessoas com 65 anos ou mais, ou com deficiência de qualquer idade. A regra geral é renda familiar de até um quarto do salário mínimo por pessoa.",
        quiz("É preciso ter contribuído com o INSS para receber o BPC?", ["Sim, por 15 anos", "Sim, por 5 anos", "Não"], 2, "O BPC é assistência social, e não aposentadoria. Por isso não exige contribuição e não paga 13º.")),
      step("Atualizar o Cadastro Único", "O cadastro precisa estar em dia, com o CPF de todas as pessoas da casa. Faça isso no CRAS antes do pedido."),
      step("Fazer o pedido", "Use o aplicativo Meu INSS ou ligue 135. O pedido é gratuito. Desconfie de quem cobra para dar entrada."),
      step("Responder ao resultado", "Se for negado, leia o motivo. Dá para recorrer, e a Defensoria Pública da União orienta sem custo quem não pode pagar."),
    ],
  },
];
