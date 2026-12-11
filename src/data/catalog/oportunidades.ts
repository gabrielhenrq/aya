import type { CatalogItem, Step } from "@/types";
import { quiz, step } from "./build";

/** Etapas comuns a todas as vagas; só a dica da apresentação muda. */
const applySteps = (tip: string): Step[] => [
  step("Ler a vaga com calma", "Confira horário, local e salário. Marque os requisitos que você já tem e os que pode aprender."),
  step("Enviar a candidatura", `Use o botão desta página. ${tip}`),
  step("Preparar a entrevista", "Separe um exemplo de problema que você resolveu: o que aconteceu, o que você fez e como terminou. Leve também uma pergunta sobre a equipe."),
];

export const oportunidades: CatalogItem[] = [
  // Crianças
  {
    id: "mostra-desenho", title: "Mostra de desenhos: quem me inspira", summary: "Desenhe uma pessoa que você admira para uma exposição no bairro.",
    pillar: "oportunidades", kind: "Mostra", format: "Com responsável", effort: "3 etapas", audiences: ["crianca"], interests: ["cultura"], org: "Galeria da Rua", place: "Muro da praça central",
    closesInDays: 18, action: "inscricao", offers: ["Seu desenho na exposição", "Certificado de artista"], requirements: ["Desenho em folha A4", "Autorização do responsável"],
    steps: [
      step("Escolher a pessoa", "Pode ser alguém famoso, uma professora, seu avô ou a moça da padaria. O que essa pessoa faz que você admira?"),
      step("Fazer o desenho", "Use a folha inteira. Coloque em volta coisas que lembram a pessoa: ferramentas, plantas, instrumentos."),
      step("Contar por que ela inspira", "Escreva uma frase atrás do desenho. Comece com: eu admiro porque..."),
    ],
  },
  {
    id: "oficina-robotica", title: "Oficina de robótica com sucata", summary: "Construa um carrinho que anda com motor e pilha, junto com outras crianças.",
    pillar: "oportunidades", kind: "Oficina", format: "Presencial", effort: "1 manhã", audiences: ["crianca"], minAge: 7, interests: ["inclusao-digital", "educacao"], org: "Coletivo Código Preto", place: "Biblioteca do bairro, sala de oficinas",
    spots: 16, action: "inscricao", sessions: [{ weekday: 6, time: "10:00" }], weeks: 3, offers: ["Todo o material incluído", "Você leva o carrinho para casa"], requirements: ["Ter 7 anos ou mais", "Um responsável fica no local"],
    steps: [
      step("Juntar sucata", "Separe tampinhas iguais, palitos e uma caixinha leve. As tampinhas vão virar rodas."),
      step("Montar o carrinho", "Na oficina, você vai ligar o motor na pilha e descobrir por que ele gira."),
      step("Melhorar a ideia", "O carrinho foi torto? Mude uma coisa por vez e teste de novo. É assim que se inventa."),
    ],
  },
  {
    id: "percussao", title: "Oficina de percussão para crianças", summary: "Tambor, agogô e xequerê: toque em grupo e conheça de onde vem cada ritmo.",
    pillar: "oportunidades", kind: "Oficina", format: "Presencial", effort: "1 vez por semana", audiences: ["crianca"], interests: ["cultura", "comunidade"], org: "Bloco Tambor Menino", place: "Quadra da escola municipal",
    spots: 20, action: "inscricao", sessions: [{ weekday: 3, time: "16:00" }, { weekday: 6, time: "9:00" }], weeks: 2, offers: ["Instrumentos emprestados durante a aula", "Apresentação no fim do semestre"],
    steps: [
      step("Achar o ritmo no corpo", "Bata palmas no tempo de uma música. Agora bata o pé. Agora os dois."),
      step("Conhecer os instrumentos", "O agogô tem dois sinos. O xequerê é uma cabaça com contas. Os dois vieram com povos africanos."),
      step("Tocar em grupo", "O segredo é ouvir quem está ao lado. Quando todo mundo escuta, o som vira um só."),
    ],
  },

  // Jovens e adultos
  {
    id: "curriculo-zero", title: "Primeiro currículo, sem experiência", summary: "Transforme escola, projetos e ajuda em casa em um currículo de uma página.",
    pillar: "oportunidades", kind: "Guia", format: "Online", effort: "40 min", audiences: ["jovem"], interests: ["primeiro-emprego"],
    steps: [
      step("Listar o que você já fez", "Cuidar de irmãos, vender doces, organizar o time, editar vídeos. Tudo isso mostra responsabilidade. Anote dez coisas sem julgar.",
        quiz("Como descrever quem cuida dos irmãos menores?", ["Não colocar, porque não é emprego", "Organização da rotina de duas crianças, com horários e tarefas", "Babá profissional"], 1, "É verdade, é específico e mostra o que você sabe fazer.")),
      step("Montar em uma página", "Nome e contato, objetivo em uma linha, escola, atividades e cursos. Não coloque CPF, foto ou endereço completo."),
      step("Pedir uma segunda leitura", "Peça a uma pessoa de confiança para ler em 30 segundos e dizer o que lembra. Se ela não lembrar do principal, suba essa parte."),
    ],
  },
  {
    id: "entrevista", title: "Entrevista: o que perguntam e o que você pode perguntar", summary: "Treine respostas, saiba o que é pergunta indevida e chegue com segurança.",
    pillar: "oportunidades", kind: "Guia", format: "Online", effort: "35 min", audiences: ["jovem", "adulto"], interests: ["primeiro-emprego", "desenvolvimento-profissional", "direitos"],
    steps: [
      step("Preparar sua apresentação", "Um minuto: quem você é, o que já fez e por que quer esta vaga. Grave no celular e ouça uma vez."),
      step("Contar uma história de trabalho", "Escolha uma situação e responda: qual era o problema, o que você fez e qual foi o resultado."),
      step("Reconhecer pergunta indevida", "Gravidez, religião, orientação sexual e exigência de “boa aparência” não fazem parte da avaliação.",
        quiz("Pedem para você mudar o cabelo crespo para conseguir a vaga. O que isso é?", ["Uma regra normal", "Uma dica de moda", "Discriminação, e pode ser denunciada"], 2, "Anote data, nome e o que foi dito. O Disque 100 e o Ministério Público do Trabalho recebem denúncias.")),
      step("Fazer suas perguntas", "Pergunte como é um dia comum, quem acompanha quem está chegando e quando sai a resposta."),
    ],
  },
  {
    id: "aprendiz", title: "Jovem aprendiz em administração", summary: "Meio período de trabalho com formação técnica incluída.",
    pillar: "oportunidades", kind: "Vaga", format: "Presencial", effort: "Meio período", audiences: ["jovem"], minAge: 14, interests: ["primeiro-emprego"], org: "Grupo Ladeira", place: "Centro, perto da estação",
    pay: "Salário mínimo por hora, vale-transporte e refeição", spots: 8, closesInDays: 9, action: "candidatura",
    offers: ["Carteira assinada", "Curso de administração um dia por semana", "Tutora para os primeiros meses"], requirements: ["Ter de 14 a 22 anos", "Estar na escola ou ter terminado o ensino médio"],
    steps: applySteps("Fale da escola e de uma atividade em que você foi responsável por algo."),
  },
  {
    id: "aprendiz-logistica", title: "Jovem aprendiz em logística", summary: "Organização de estoque e apoio a entregas, sempre durante o dia.",
    pillar: "oportunidades", kind: "Vaga", format: "Presencial", effort: "Meio período", audiences: ["jovem"], minAge: 14, interests: ["primeiro-emprego", "desenvolvimento-profissional"], org: "Armazém Boa Vista", place: "Distrito industrial, com ônibus fretado",
    pay: "Salário mínimo por hora e vale-transporte", spots: 5, closesInDays: 16, action: "candidatura",
    offers: ["Carteira assinada", "Curso de logística", "Transporte da empresa"], requirements: ["Ter de 14 a 22 anos", "Frequência escolar em dia"],
    steps: applySteps("Conte como você organiza a rotina entre escola e outras tarefas."),
  },
  {
    id: "estagio-design", title: "Estágio em design digital", summary: "Para estudantes de ensino técnico ou superior, sem exigir experiência.",
    pillar: "oportunidades", kind: "Estágio", format: "Híbrido", effort: "30 h por semana", audiences: ["jovem"], minAge: 16, interests: ["primeiro-emprego", "desenvolvimento-profissional", "cultura"], org: "Estúdio Cabaça", place: "Duas vezes por semana no estúdio, centro",
    pay: "Bolsa de R$ 1.300, vale-transporte e recesso remunerado", spots: 2, closesInDays: 6, action: "candidatura",
    offers: ["Computador emprestado", "Orientação semanal com a equipe"], requirements: ["Matrícula em curso técnico ou superior", "Três trabalhos para mostrar, inclusive pessoais"],
    steps: [
      step("Organizar três trabalhos", "Para cada um, escreva o problema, a sua ideia e o resultado. Cartaz da igreja e arte do time contam."),
      step("Enviar a candidatura", "Use o botão desta página. No texto, escolha um dos trabalhos e conte uma decisão que você tomou."),
      step("Conversar com a equipe", "Leve os trabalhos abertos no celular. Explique o que faria diferente hoje."),
    ],
  },
  {
    id: "dev-junior", title: "Pessoa desenvolvedora júnior", summary: "Vaga afirmativa para pessoas negras, com seis meses de formação remunerada.",
    pillar: "oportunidades", kind: "Vaga", format: "Remoto", effort: "Tempo integral", audiences: ["jovem", "adulto"], minAge: 18, interests: ["desenvolvimento-profissional", "primeiro-emprego", "inclusao-digital"], org: "Malungo Tecnologia",
    pay: "R$ 3.400 por mês, plano de saúde e auxílio internet", spots: 6, closesInDays: 14, action: "candidatura",
    offers: ["Notebook da empresa", "Dupla com uma pessoa experiente", "Horário de estudo na jornada"], requirements: ["Noções de lógica de programação", "Um projeto próprio, mesmo pequeno", "Diploma não é exigido"],
    steps: applySteps("Cole o link de um projeto, mesmo inacabado, e diga o que aprendeu com ele."),
  },
  {
    id: "atendimento", title: "Atendimento ao cliente", summary: "Suporte por chat e telefone, com treinamento pago e escala fixa.",
    pillar: "oportunidades", kind: "Vaga", format: "Remoto", effort: "6 h por dia", audiences: ["adulto", "jovem"], minAge: 18, interests: ["desenvolvimento-profissional", "primeiro-emprego"], org: "Rede Alô Comunidade",
    pay: "R$ 1.850 por mês e auxílio internet", spots: 20, closesInDays: 11, action: "candidatura",
    offers: ["Treinamento pago de três semanas", "Equipamento enviado para casa"], requirements: ["Ensino médio completo", "Lugar silencioso para atender"],
    steps: applySteps("Conte uma vez em que você acalmou alguém ou resolveu uma confusão."),
  },
  {
    id: "analista", title: "Analista administrativo", summary: "Contas a pagar, planilhas e contato com fornecedores em uma cooperativa.",
    pillar: "oportunidades", kind: "Vaga", format: "Híbrido", effort: "Tempo integral", audiences: ["adulto"], interests: ["desenvolvimento-profissional"], org: "Cooperativa Mãos Dadas", place: "Três dias por semana no escritório, zona norte",
    pay: "R$ 3.100 por mês e vale-alimentação", spots: 1, closesInDays: 5, action: "candidatura",
    offers: ["Horário flexível para quem cuida de alguém", "Plano de carreira por escrito"], requirements: ["Experiência com rotinas de escritório", "Planilhas em nível intermediário"],
    steps: applySteps("Cite uma rotina que você organizou e quanto tempo ela economizou."),
  },
  {
    id: "cozinha", title: "Cozinheira ou cozinheiro", summary: "Cozinha de almoço com cardápio brasileiro e afro-brasileiro. Folga aos domingos.",
    pillar: "oportunidades", kind: "Vaga", format: "Presencial", effort: "Tempo integral", audiences: ["adulto"], interests: ["desenvolvimento-profissional", "cultura"], org: "Restaurante Dendê da Vila", place: "Rua do mercado municipal",
    pay: "R$ 2.450 por mês, refeição e vale-transporte", spots: 2, closesInDays: 22, action: "candidatura",
    offers: ["Carteira assinada", "Folga fixa aos domingos", "Curso de manipulação de alimentos na entrada"], requirements: ["Experiência com almoço em volume, formal ou não"],
    steps: applySteps("Diga para quantas pessoas você já cozinhou e qual prato faz melhor."),
  },
  {
    id: "mentoria", title: "Mentoria de carreira com profissionais negros", summary: "Conversas individuais para traçar um plano e acompanhar seus próximos passos.",
    pillar: "oportunidades", kind: "Mentoria", format: "Online", effort: "4 encontros", audiences: ["jovem", "adulto"], minAge: 16, interests: ["desenvolvimento-profissional", "primeiro-emprego"], org: "Rede Caminho Aberto",
    action: "agendamento", sessions: [{ weekday: 2, time: "19:00" }, { weekday: 4, time: "20:00" }], weeks: 2,
    choices: { label: "Com quem você quer conversar?", options: [
      { name: "Luana Teixeira", detail: "Engenheira de dados. Ajuda com entrada e transição para tecnologia." },
      { name: "Robson Amaral", detail: "Gestor hospitalar. Ajuda com carreira em saúde e liderança." },
      { name: "Cecília Nogueira", detail: "Advogada trabalhista. Ajuda com concursos e carreira jurídica." },
      { name: "Davi Conceição", detail: "Diretor de arte. Ajuda com portfólio e trabalho autônomo." },
    ] },
    offers: ["Quatro conversas de 50 minutos", "Plano escrito ao final"],
    steps: [
      step("Contar sua história", "No primeiro encontro, fale do caminho até aqui. O que deu certo também entra."),
      step("Definir um objetivo", "Escolha um só, com prazo. “Conseguir um estágio até junho” funciona melhor do que “melhorar de vida”."),
      step("Montar o plano", "Divida o objetivo em tarefas de uma semana. Combine com quem orienta o que será cobrado."),
      step("Revisar o progresso", "Olhe o que avançou e o que travou. Ajuste o plano e combine como manter contato."),
    ],
  },
  {
    id: "recolocacao", title: "Currículo e entrevista para recolocação", summary: "Reorganize sua experiência e treine respostas para as perguntas mais comuns.",
    pillar: "oportunidades", kind: "Oficina", format: "Online", effort: "3 encontros", audiences: ["adulto"], interests: ["desenvolvimento-profissional"], org: "Rede Caminho Aberto",
    spots: 30, action: "inscricao", sessions: [{ weekday: 3, time: "19:30" }], weeks: 3, offers: ["Revisão individual do currículo", "Simulação de entrevista com retorno"],
    steps: [
      step("Listar experiências", "Inclua trabalho informal, voluntariado e o período cuidando da família. Anote resultados, não só tarefas."),
      step("Reescrever o currículo", "Duas páginas no máximo. Comece pelo que tem mais relação com a vaga, e não pelo mais antigo."),
      step("Simular a entrevista", "Treine a resposta sobre o tempo parado: seja breve, diga a verdade e termine falando do que quer agora."),
    ],
  },
  {
    id: "negocio", title: "Do fazer ao faturar", summary: "Preço, fluxo de caixa e formalização para quem já vende e quer crescer.",
    pillar: "oportunidades", kind: "Programa", format: "Híbrido", effort: "8 semanas", audiences: ["adulto", "jovem"], minAge: 18, interests: ["empreendedorismo"], org: "Incubadora Tabuleiro", place: "Encontros quinzenais no centro cultural",
    spots: 35, closesInDays: 17, action: "inscricao", offers: ["Consultoria individual", "Acesso à feira de encerramento"], requirements: ["Já ter vendido algo, mesmo sem empresa aberta"],
    steps: [
      step("Calcular o preço certo", "Some material, seu tempo, embalagem, taxa da máquina e uma parte das contas fixas. Só depois coloque o lucro.",
        quiz("Um bolo gasta R$ 20 de material e 2 horas suas. Vender por R$ 22 dá lucro?", ["Sim, R$ 2", "Não, porque o tempo e as contas ficaram de fora", "Sim, se vender muitos"], 1, "Sem contar seu trabalho, vender mais só aumenta o cansaço.")),
      step("Organizar o caixa", "Separe o dinheiro do negócio do dinheiro da casa, nem que seja em dois envelopes. Defina um valor fixo para você."),
      step("Formalizar o negócio", "O registro como MEI é gratuito no Portal do Empreendedor. Confira se a sua atividade está na lista e o limite anual de faturamento."),
      step("Planejar as vendas", "Escolha um produto principal e um canal. Anote por quatro semanas quantas pessoas perguntaram e quantas compraram."),
    ],
  },
  {
    id: "microcredito", title: "Microcrédito com orientação", summary: "Valor pequeno para equipamento ou estoque, com acompanhamento antes e depois.",
    pillar: "oportunidades", kind: "Crédito", format: "Presencial", effort: "1 atendimento", audiences: ["adulto"], interests: ["empreendedorismo"], org: "Banco Comunitário Semente", place: "Ao lado da associação comercial",
    action: "agendamento", sessions: [{ weekday: 1, time: "10:00" }, { weekday: 5, time: "14:00" }], weeks: 2, pay: "De R$ 500 a R$ 5.000",
    offers: ["Simulação por escrito antes de assinar", "Grupo de apoio entre empreendedores"], requirements: ["Negócio funcionando há seis meses", "Anotações de venda, mesmo em caderno"],
    steps: [
      step("Definir para que serve", "Crédito é para o que aumenta a venda ou reduz o custo. Para cobrir dívida antiga, negocie a dívida primeiro."),
      step("Comparar o custo total", "Peça o valor final, com juros e tarifas. Compare com pelo menos outra opção."),
      step("Combinar a parcela", "A parcela precisa caber no seu pior mês, e não no melhor."),
    ],
  },
  {
    id: "saberes", title: "Ensine o que você sabe", summary: "Compartilhe um ofício, uma receita ou uma história em oficinas para outras gerações.",
    pillar: "oportunidades", kind: "Oficina", format: "Presencial", effort: "1 encontro", audiences: ["idoso", "adulto"], interests: ["cultura", "comunidade", "empreendedorismo"], org: "Casa de Convivência Baobá", place: "Cozinha e sala de oficinas",
    pay: "Ajuda de custo de R$ 180 por oficina", action: "inscricao",
    choices: { label: "O que você gostaria de ensinar?", options: [{ name: "Cozinha", detail: "Receitas e quitutes de família" }, { name: "Trabalhos manuais", detail: "Costura, crochê, trança, marcenaria" }, { name: "Histórias e música", detail: "Memórias, cantos e brincadeiras" }] },
    steps: [
      step("Escolher o saber", "Pense no que as pessoas sempre pedem para você fazer. Provavelmente é isso."),
      step("Planejar a oficina", "Duas horas, até dez pessoas e um resultado que elas levem para casa. A equipe ajuda com o material."),
      step("Combinar o encontro", "Visite o espaço antes, escolha o dia e diga do que precisa para ficar confortável."),
    ],
  },

  // Pessoas idosas
  {
    id: "recepcao-60", title: "Recepção em meio período", summary: "Vaga com incentivo a pessoas com mais de 60 anos, em um centro cultural.",
    pillar: "oportunidades", kind: "Vaga", format: "Presencial", effort: "4 h por dia", audiences: ["idoso"], interests: ["desenvolvimento-profissional", "cultura"], org: "Centro Cultural Ladeira Alta", place: "Prédio com elevador e assento na recepção",
    pay: "R$ 1.400 por mês e vale-transporte", spots: 2, closesInDays: 15, action: "candidatura",
    offers: ["Carteira assinada", "Trabalho sentado na maior parte do tempo", "Treinamento no computador"], requirements: ["Gostar de receber pessoas", "Ensino fundamental completo"],
    steps: applySteps("Conte de um trabalho em que você lidava com pessoas, mesmo que faça tempo."),
  },
  {
    id: "conselheiro", title: "Oriente jovens em início de carreira", summary: "Trabalho voluntário: uma conversa por mês com quem está começando.",
    pillar: "oportunidades", kind: "Mentoria", format: "Online", effort: "1 h por mês", audiences: ["idoso", "adulto"], interests: ["comunidade", "desenvolvimento-profissional"], org: "Rede Caminho Aberto", action: "inscricao",
    choices: { label: "Como prefere conversar?", options: [{ name: "Telefone", detail: "Ligação comum, sem internet" }, { name: "Vídeo", detail: "Com ajuda para instalar o aplicativo" }] },
    offers: ["Preparação antes da primeira conversa", "Equipe disponível para dúvidas"],
    steps: [
      step("Lembrar do começo", "O que você gostaria de ter ouvido aos 18 anos? Anote três coisas."),
      step("Participar da preparação", "É um encontro de uma hora sobre escuta, limites e o que fazer se surgir um assunto delicado."),
      step("Ter a primeira conversa", "Pergunte mais do que responda. Termine combinando um próximo passo pequeno."),
    ],
  },
];
