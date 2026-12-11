import type { CatalogItem } from "@/types";
import { step } from "./build";

const phases = ["Registro no bairro", "Reunião de moradores", "Pedido protocolado", "Resposta do poder público"];

/** Andamento de uma demanda: `done` é quantas fases já passaram. */
const support = (base: number, goal: number, done: number, texts: [string, string, string, string]): CatalogItem["support"] => ({
  base, goal, timeline: phases.map((title, i) => ({ title, text: texts[i], done: i < done })),
});

export const comunidade: CatalogItem[] = [
  {
    id: "contos", title: "Contação de histórias africanas", summary: "Uma roda para ouvir, imaginar e recontar do seu jeito.",
    pillar: "comunidade", kind: "Encontro", format: "Com responsável", effort: "1 h", audiences: ["crianca"], interests: ["cultura", "comunidade"], org: "Roda Griô Mirim", place: "Biblioteca do bairro, tapete das crianças",
    action: "participacao", sessions: [{ weekday: 6, time: "10:30" }], weeks: 2, offers: ["Histórias de Anansi, a aranha que conquistou todas as histórias", "Roda de música no final"],
    steps: [
      step("Ouvir uma história", "Na África Ocidental, os griôs guardam a memória do povo contando e cantando. Escute com os olhos fechados por um minuto."),
      step("Desenhar a parte favorita", "Qual cena ficou na sua cabeça? Desenhe antes de esquecer."),
      step("Recontar para alguém", "Conte do seu jeito. Pode mudar as vozes e inventar um final."),
    ],
  },
  {
    id: "rua-brincar", title: "Rua de brincar", summary: "A rua fecha para os carros e abre para corda, peteca e amarelinha.",
    pillar: "comunidade", kind: "Encontro", format: "No bairro", effort: "Domingo de manhã", audiences: ["crianca", "adulto", "jovem"], interests: ["comunidade", "cultura"], org: "Moradores da Rua das Acácias", place: "Rua das Acácias, entre a praça e a escola",
    action: "participacao", sessions: [{ weekday: 0, time: "9:00" }], weeks: 2,
    choices: { label: "Como você vai participar?", options: [{ name: "Brincando", detail: "É só chegar" }, { name: "Ajudando", detail: "Montagem, água e segurança" }] },
    steps: [
      step("Escolher uma brincadeira", "Pergunte a alguém mais velho do que brincava na rua. Anote as regras."),
      step("Ir para a rua", "Leve água, boné e protetor solar. Criança vai sempre com um responsável."),
      step("Ensinar a outra pessoa", "Ensine a brincadeira que você trouxe para alguém que não conhecia."),
    ],
  },
  {
    id: "biblioteca", title: "Biblioteca comunitária", summary: "Busca livros, estantes e pessoas para organizar o acervo.",
    pillar: "comunidade", kind: "Projeto", format: "No bairro", effort: "Voluntariado", audiences: ["jovem", "adulto", "idoso", "crianca"], interests: ["educacao", "comunidade", "cultura"], org: "Biblioteca Dona Nair", place: "Antigo salão paroquial",
    action: "participacao", choices: { label: "Como você quer ajudar?", options: [{ name: "Doar livros", detail: "Infantis e de autores negros são os mais pedidos" }, { name: "Organizar o acervo", detail: "Mutirão aos sábados" }, { name: "Ler para crianças", detail: "Uma hora por mês" }] },
    offers: ["Empréstimo de livros para o bairro", "Espaço de estudo com internet"],
    steps: [
      step("Visitar o espaço", "Vá em um sábado pela manhã, conheça quem cuida e veja o que falta."),
      step("Escolher como ajudar", "Uma hora por mês já faz diferença. Escolha algo que caiba na sua rotina."),
      step("Participar de um mutirão", "Leve um livro que marcou você e conte o motivo a quem for receber."),
    ],
  },
  {
    id: "horta", title: "Horta do bairro", summary: "Canteiros coletivos com colheita dividida entre quem cuida.",
    pillar: "comunidade", kind: "Projeto", format: "No bairro", effort: "2 h por semana", audiences: ["adulto", "idoso", "jovem", "crianca"], interests: ["comunidade", "saude", "cultura"], org: "Horta Chão Fértil", place: "Terreno atrás do posto de saúde",
    action: "participacao", sessions: [{ weekday: 6, time: "8:00" }, { weekday: 3, time: "16:30" }], weeks: 2,
    choices: { label: "Do que você quer cuidar?", options: [{ name: "Plantio e rega", detail: "Trabalho leve, com ferramentas no local" }, { name: "Ervas e chás", detail: "Canteiro das mais velhas" }, { name: "Divisão da colheita", detail: "Organizar cestas para as famílias" }] },
    steps: [
      step("Conhecer os canteiros", "Pergunte o que está na época. Cada canteiro tem uma pessoa de referência."),
      step("Adotar um cuidado", "Regar às quartas ou tirar mato aos sábados. Combine com quem divide o turno."),
      step("Levar para a cozinha", "Na colheita, troque uma receita com alguém do grupo."),
    ],
  },
  {
    id: "memoria", title: "Memória viva do bairro", summary: "Registro em áudio e foto das histórias de quem construiu o lugar.",
    pillar: "comunidade", kind: "Projeto", format: "Presencial", effort: "Às sextas", audiences: ["idoso", "jovem", "adulto"], interests: ["cultura", "comunidade"], org: "Acervo Nossa Rua", place: "Biblioteca Dona Nair",
    action: "participacao", sessions: [{ weekday: 5, time: "15:00" }], weeks: 2,
    choices: { label: "Qual será o seu papel?", options: [{ name: "Contar", detail: "Gravar uma conversa sobre sua história" }, { name: "Registrar", detail: "Fotografar, gravar e transcrever" }] },
    steps: [
      step("Escolher uma história", "A chegada ao bairro, a primeira escola, o baile, a enchente. Uma lembrança por conversa."),
      step("Gravar a conversa", "Comece perguntando o nome e o ano. Deixe o silêncio acontecer, porque a memória precisa de tempo."),
      step("Compartilhar no encontro", "Só vai para o acervo o que a pessoa autorizar. Ouça a gravação junto com ela antes."),
    ],
  },
  {
    id: "feira", title: "Feira de empreendedores negros", summary: "Para vender, trocar contatos e fortalecer negócios locais.",
    pillar: "comunidade", kind: "Projeto", format: "No bairro", effort: "Mensal", audiences: ["adulto", "jovem"], interests: ["empreendedorismo", "comunidade", "cultura"], org: "Feira Tabuleiro", place: "Praça central",
    spots: 24, closesInDays: 13, action: "inscricao",
    choices: { label: "O que você vai levar?", options: [{ name: "Comida", detail: "Com ponto de energia" }, { name: "Moda e beleza", detail: "Banca com espelho" }, { name: "Arte e serviços", detail: "Banca simples ou mesa" }] },
    offers: ["Banca e toldo incluídos", "Divulgação no bairro"], requirements: ["Ter 18 anos ou ir com um responsável", "Contribuição de R$ 25 por edição"],
    steps: [
      step("Conhecer a organização", "Visite uma edição antes de vender. Veja o que sai mais e em que horário."),
      step("Inscrever seu produto", "Escolha até cinco itens com preço visível. Menos opções ajudam quem compra a decidir."),
      step("Montar a banca", "Leve troco, embalagem, placa de Pix e um caderno para anotar contatos."),
    ],
  },
  {
    id: "cineclube", title: "Cineclube na laje", summary: "Filmes de diretoras e diretores negros, seguidos de conversa.",
    pillar: "comunidade", kind: "Encontro", format: "No bairro", effort: "Às sextas", audiences: ["jovem", "adulto"], interests: ["cultura", "comunidade"], org: "Cineclube Céu Aberto", place: "Laje da sede do bloco",
    action: "participacao", sessions: [{ weekday: 5, time: "19:30" }], weeks: 2, offers: ["Pipoca liberada", "Filme com legenda"],
    steps: [
      step("Reservar seu lugar", "São 40 cadeiras. Quem tiver, leva uma almofada."),
      step("Assistir ao filme", "Repare em uma coisa além da história: a luz, a música ou quem aparece em silêncio."),
      step("Entrar na conversa", "Traga uma pergunta, não precisa ser uma opinião pronta."),
    ],
  },
  {
    id: "coletivo", title: "Coletivo de juventude negra", summary: "Encontros para criar projetos, organizar saraus e discutir o bairro.",
    pillar: "comunidade", kind: "Projeto", format: "Presencial", effort: "Semanal", audiences: ["jovem"], interests: ["comunidade", "cultura", "direitos"], org: "Coletivo Amanhã", place: "Centro de juventude",
    action: "participacao", sessions: [{ weekday: 6, time: "16:00" }], weeks: 3,
    choices: { label: "O que você curte fazer?", options: [{ name: "Comunicação", detail: "Vídeo, texto e redes" }, { name: "Eventos", detail: "Sarau, batalha de rima e som" }, { name: "Articulação", detail: "Conversa com escolas e conselhos" }] },
    steps: [
      step("Aparecer em uma reunião", "A primeira é só para conhecer. Pode levar uma amiga ou um amigo."),
      step("Entrar em uma frente", "Escolha uma tarefa pequena, com prazo. É assim que se entende como o grupo funciona."),
      step("Propor algo seu", "Leve uma ideia com três respostas: para quem é, quanto custa e quem topa ajudar."),
    ],
  },
  {
    id: "samba", title: "Samba da velha guarda", summary: "Tarde de música, dança sentada ou em pé e café passado na hora.",
    pillar: "comunidade", kind: "Encontro", format: "Presencial", effort: "Aos domingos", audiences: ["idoso", "adulto"], interests: ["cultura", "comunidade", "saude"], org: "Casa de Convivência Baobá", place: "Salão térreo, com rampa e banheiro adaptado",
    action: "participacao", sessions: [{ weekday: 0, time: "15:00" }], weeks: 3, offers: ["Transporte solidário para quem precisa", "Café e bolo"],
    steps: [
      step("Escolher uma música", "Pense em um samba que conta um pedaço da sua vida."),
      step("Ir ao salão", "Use sapato firme. Se precisar de carona, avise no recado da participação."),
      step("Convidar alguém", "Chame um vizinho que anda sumido. Muita gente só espera o convite."),
    ],
  },
  {
    id: "conselho", title: "Como participar das decisões do bairro", summary: "Conselhos de saúde, escola e segurança são abertos. Veja como entrar.",
    pillar: "comunidade", kind: "Guia", format: "Online", effort: "15 min", audiences: ["jovem", "adulto", "idoso"], interests: ["direitos", "comunidade"],
    steps: [
      step("Escolher um tema", "Posto de saúde, escola, transporte, cultura. Comece pelo que mais afeta sua semana."),
      step("Descobrir quando se reúne", "Pergunte no próprio posto ou na escola. As reuniões dos conselhos costumam ser abertas a quem quiser assistir."),
      step("Falar na reunião", "Chegue antes e peça inscrição. Em dois minutos, diga o problema, quem é afetado e o que você pede."),
    ],
  },

  // Demandas do território
  {
    id: "iluminacao", title: "Iluminação no caminho da escola", summary: "Onze postes apagados no trajeto de quem estuda à noite.",
    pillar: "comunidade", kind: "Demanda", format: "No bairro", effort: "Apoio coletivo", audiences: ["jovem", "adulto", "idoso"], interests: ["comunidade", "direitos"], org: "Moradores da Rua das Acácias", place: "Rua das Acácias e travessas",
    support: support(184, 250, 2, ["Moradores marcaram onze pontos escuros no mapa.", "Reunião com 32 pessoas definiu as três ruas mais urgentes.", "O pedido segue quando chegar a 250 apoios.", "O prazo sai depois do protocolo."]),
    steps: [
      step("Registrar os pontos", "Anote o número que aparece na placa do poste. É ele que a equipe de manutenção usa."),
      step("Reunir apoios", "Converse com quem passa ali à noite: estudantes, trabalhadoras, comerciantes."),
      step("Protocolar o pedido", "Leve a lista à ouvidoria da prefeitura e guarde o número do protocolo."),
    ],
  },
  {
    id: "onibus", title: "Ônibus aos domingos", summary: "A linha que liga o bairro ao hospital não circula aos domingos.",
    pillar: "comunidade", kind: "Demanda", format: "No bairro", effort: "Apoio coletivo", audiences: ["jovem", "adulto", "idoso"], interests: ["comunidade", "direitos", "saude"], org: "Comissão de Transporte do Bairro", place: "Linha entre Vila Nova e o hospital geral",
    support: support(412, 400, 3, ["Passageiros registraram o problema durante dois meses.", "A comissão reuniu horários de plantão e de visita do hospital.", "Pedido entregue com a lista de apoios.", "Aguardando a resposta da secretaria de transporte."]),
    steps: [
      step("Contar como afeta você", "Escreva quanto tempo e dinheiro você gasta hoje para fazer esse trajeto."),
      step("Apoiar o pedido", "Use o botão desta página e converse com mais duas pessoas."),
      step("Acompanhar a resposta", "A comissão divulga cada passo. Vá à audiência se puder."),
    ],
  },
  {
    id: "quadra", title: "Reforma da quadra", summary: "Piso quebrado e sem cobertura: o esporte para quando chove.",
    pillar: "comunidade", kind: "Demanda", format: "No bairro", effort: "Apoio coletivo", audiences: ["jovem", "adulto"], interests: ["comunidade", "saude", "cultura"], org: "Coletivo Amanhã", place: "Praça da Juventude",
    support: support(96, 300, 1, ["Fotos do piso e da iluminação reunidas pelo coletivo.", "A primeira reunião vai escolher as prioridades.", "O pedido segue quando chegar a 300 apoios.", "O prazo sai depois do protocolo."]),
    steps: [
      step("Registrar o problema", "Tire fotos com data e anote que atividades usam a quadra durante a semana."),
      step("Juntar quem usa", "Times, escola, capoeira e ginástica das mais velhas têm o mesmo interesse."),
      step("Levar ao orçamento", "Pergunte à prefeitura sobre audiências do orçamento. É lá que a reforma ganha verba."),
    ],
  },
  {
    id: "creche", title: "Mais vagas na creche", summary: "Famílias esperam vaga perto de casa para poder trabalhar.",
    pillar: "comunidade", kind: "Demanda", format: "No bairro", effort: "Apoio coletivo", audiences: ["adulto", "idoso"], interests: ["comunidade", "assistencia-social", "educacao"], org: "Associação Colo de Vó", place: "Creche municipal do bairro",
    support: support(267, 350, 2, ["Levantamento com 58 famílias na fila.", "Encontro com a direção da creche e a associação.", "O pedido segue quando chegar a 350 apoios.", "O prazo sai depois do protocolo."]),
    steps: [
      step("Entrar na lista oficial", "Faça o cadastro na secretaria de educação e guarde o comprovante. Sem ele, a fila não aparece nos números."),
      step("Apoiar o pedido coletivo", "Use o botão desta página e conte sua situação na próxima reunião."),
      step("Conhecer seu direito", "A creche é direito da criança. Se a vaga for negada, a Defensoria Pública pode orientar."),
    ],
  },
];
