import type { CatalogItem } from "@/types";
import { quiz, step } from "./build";

export const educacao: CatalogItem[] = [
  // Crianças
  {
    id: "missao-inventores", title: "Grandes invenções, grandes nomes", summary: "Conheça cientistas e inventores negros e recrie uma invenção com material de casa.",
    pillar: "educacao", kind: "Missão", format: "Em casa", effort: "4 etapas", audiences: ["crianca"], interests: ["educacao", "cultura"],
    offers: ["Histórias curtas para ler em voz alta", "Uma invenção feita por você"], requirements: ["Papelão, tampinhas e cola", "Um adulto por perto na hora de cortar"],
    steps: [
      step("Conhecer a história", "Enedina Alves Marques foi a primeira mulher negra a se formar em engenharia no Brasil, em 1945. Garrett Morgan criou um semáforo com um sinal de atenção entre o pare e o siga. Lewis Latimer fez a lâmpada durar mais tempo acesa.",
        quiz("O que Garrett Morgan ajudou a melhorar?", ["O telefone", "O semáforo", "A bicicleta"], 1, "O semáforo dele tinha um sinal extra, que avisava todo mundo para esperar antes de trocar.")),
      step("Escolher uma invenção", "Qual delas resolve um problema que você já viu na rua ou em casa? Escolha uma e desenhe no papel como ela funciona."),
      step("Montar a sua versão", "Use papelão, tampinhas e o que mais tiver. Não precisa funcionar de verdade. Precisa mostrar a sua ideia."),
      step("Mostrar para a família", "Conte quem inventou primeiro, que problema a pessoa queria resolver e o que você mudou na sua versão."),
    ],
  },
  {
    id: "missao-mapa", title: "O mapa do meu bairro", summary: "Desenhe o caminho da sua casa até um lugar de que você gosta.",
    pillar: "educacao", kind: "Missão", format: "Com responsável", effort: "3 etapas", audiences: ["crianca"], interests: ["educacao", "comunidade"],
    requirements: ["Papel e lápis de cor", "Um adulto para o passeio"],
    steps: [
      step("Escolher o lugar", "Pode ser a escola, a praça, a casa da avó ou a padaria. Feche os olhos e tente lembrar do caminho."),
      step("Observar o caminho", "Ande com um adulto e anote três coisas que ajudam a não se perder: uma árvore grande, um muro colorido, uma esquina.",
        quiz("O que é um ponto de referência?", ["Algo fácil de reconhecer no caminho", "O lugar mais longe de casa", "O nome da sua rua"], 0, "Pontos de referência ajudam qualquer pessoa a se localizar.")),
      step("Desenhar o mapa", "Desenhe sua casa de um lado e o lugar do outro. Coloque os pontos de referência no meio e peça para alguém seguir o mapa."),
    ],
  },
  {
    id: "missao-codigo", title: "Primeiros passos em programação", summary: "Dê ordens a um robô de papel e descubra como pensa um computador.",
    pillar: "educacao", kind: "Missão", format: "Em casa", effort: "3 etapas", audiences: ["crianca"], interests: ["inclusao-digital", "educacao"],
    requirements: ["Papel quadriculado ou um piso com quadrados", "Um boneco para ser o robô"],
    steps: [
      step("Criar o robô de papel", "Recorte um robô e desenhe um labirinto com quadrados. Marque onde ele começa e onde está o tesouro."),
      step("Escrever as ordens", "O robô só entende três ordens: ande, vire à direita, vire à esquerda. Escreva a lista que leva até o tesouro.",
        quiz("Se uma ordem estiver fora de lugar, o que o robô faz?", ["Adivinha o que você queria", "Para e pergunta", "Segue a ordem errada mesmo assim"], 2, "Computadores fazem exatamente o que está escrito. Por isso a ordem importa tanto.")),
      step("Testar e corrigir", "Siga a lista passo a passo. Bateu na parede? Ache a ordem errada e conserte. Quem programa faz isso o dia inteiro."),
    ],
  },
  {
    id: "missao-adinkra", title: "Símbolos que falam", summary: "Conheça os adinkra, desenhos da África Ocidental que guardam ensinamentos.",
    pillar: "educacao", kind: "Missão", format: "Em casa", effort: "3 etapas", audiences: ["crianca"], interests: ["cultura", "educacao"],
    offers: ["Dois símbolos para reconhecer por aí", "Um carimbo criado por você"],
    steps: [
      step("Conhecer dois símbolos", "Os povos acã, de Gana e da Costa do Marfim, criaram os adinkra. Sankofa é um pássaro que olha para trás: aprender com o passado. Aya é uma samambaia: ela cresce até em lugar difícil.",
        quiz("O que Sankofa ensina?", ["Correr sem olhar para trás", "Aprender com o que já passou", "Guardar segredo"], 1, "O pássaro anda para a frente, mas vira a cabeça para buscar o que ficou.")),
      step("Criar o seu símbolo", "Pense em uma coisa importante para a sua família: união, coragem, risada. Que desenho simples mostra isso?"),
      step("Fazer um carimbo", "Recorte o desenho em uma bandeja de isopor limpa, passe tinta e carimbe um papel ou um pano velho."),
    ],
  },
  {
    id: "missao-mancala", title: "Mancala: matemática em jogo", summary: "Monte um tabuleiro com caixa de ovos e aprenda um jogo muito antigo, popular em toda a África.",
    pillar: "educacao", kind: "Missão", format: "Em casa", effort: "3 etapas", audiences: ["crianca"], interests: ["educacao", "cultura"],
    requirements: ["Uma caixa de ovos vazia", "48 sementes, feijões ou botões", "Alguém para jogar"],
    steps: [
      step("Montar o tabuleiro", "Cada lado da caixa de ovos tem seis casas. Coloque quatro sementes em cada uma e um potinho em cada ponta.",
        quiz("São 12 casas com 4 sementes. Quantas sementes ao todo?", ["16", "36", "48"], 2, "12 vezes 4 é 48. Você acabou de fazer a primeira conta do jogo.")),
      step("Aprender a semear", "Pegue todas as sementes de uma casa sua e distribua uma por vez nas casas seguintes. Passou pelo seu potinho? Deixe uma lá."),
      step("Jogar uma partida", "Quem juntar mais sementes no potinho vence. Antes de cada jogada, tente prever onde cai a última semente."),
    ],
  },
  {
    id: "missao-livro", title: "Meu primeiro livro", summary: "Escreva e ilustre uma história, como fizeram Carolina Maria de Jesus e Maria Firmina dos Reis.",
    pillar: "educacao", kind: "Missão", format: "Em casa", effort: "4 etapas", audiences: ["crianca"], interests: ["educacao", "cultura"],
    steps: [
      step("Conhecer duas escritoras", "Carolina Maria de Jesus escrevia em cadernos que encontrava no lixo, e o diário dela foi lido em muitos países. Maria Firmina dos Reis era professora e publicou o romance Úrsula em 1859."),
      step("Escolher quem vai na história", "Pode ser você, seu cachorro ou alguém inventado. O que essa pessoa quer? O que atrapalha?"),
      step("Escrever e desenhar", "Dobre quatro folhas ao meio. Uma frase e um desenho por página já fazem um livro."),
      step("Fazer o lançamento", "Crie a capa com seu nome e leia em voz alta para alguém. Todo livro precisa de leitores."),
    ],
  },

  // Jovens e adultos
  {
    id: "cotas", title: "Cotas e permanência na universidade", summary: "Entenda quem tem direito, quais documentos separar e como se manter no curso.",
    pillar: "educacao", kind: "Guia", format: "Online", effort: "40 min", audiences: ["jovem", "adulto"], interests: ["educacao", "direitos"],
    offers: ["Critérios explicados em linguagem simples", "Lista de documentos para ir separando"],
    steps: [
      step("Entender as modalidades", "Universidades e institutos federais reservam pelo menos metade das vagas para quem fez todo o ensino médio em escola pública. Dentro delas há vagas para pessoas pretas, pardas, indígenas, quilombolas e com deficiência. Universidades estaduais têm regras próprias.",
        quiz("Qual é a condição básica da reserva de vagas nas universidades federais?", ["Ter nota acima de 900", "Ter feito todo o ensino médio em escola pública", "Morar perto da universidade"], 1, "A escola pública é a porta de entrada. Os outros critérios se somam a ela.")),
      step("Conferir os critérios", "Metade das vagas reservadas é para famílias com renda de até um salário mínimo por pessoa. Pela lei atual, você disputa primeiro a ampla concorrência e usa a cota só se precisar dela."),
      step("Separar documentos", "Histórico escolar, RG, CPF e comprovantes de renda de quem mora com você. Para as vagas raciais há autodeclaração e, em geral, uma banca que observa as características físicas."),
      step("Conhecer os auxílios", "Depois da matrícula, procure a assistência estudantil. Moradia, alimentação e transporte costumam ter edital nas primeiras semanas de aula."),
    ],
  },
  {
    id: "enem-prouni", title: "Enem, Sisu e Prouni sem confusão", summary: "Para que serve cada um, em que ordem acontecem e como pedir isenção da taxa.",
    pillar: "educacao", kind: "Guia", format: "Online", effort: "30 min", audiences: ["jovem", "adulto"], interests: ["educacao"],
    steps: [
      step("Separar as siglas", "O Enem é a prova. O Sisu usa a nota do Enem para distribuir vagas em universidades públicas. O Prouni usa a nota do Enem para bolsas em faculdades particulares.",
        quiz("Você quer uma bolsa em faculdade particular. Qual caminho?", ["Sisu", "Encceja", "Prouni"], 2, "O Prouni oferece bolsas de 50% ou 100% em instituições privadas.")),
      step("Pedir a isenção da taxa", "Quem está terminando o ensino médio na rede pública ou tem família no Cadastro Único pode pedir isenção. O pedido costuma abrir antes da inscrição, então acompanhe o calendário na página do Inep."),
      step("Conferir as regras do Prouni", "A bolsa integral é para renda familiar de até um salário mínimo e meio por pessoa. É preciso ter média de pelo menos 450 pontos no Enem e não zerar a redação."),
      step("Montar seu calendário", "Anote quatro datas: isenção, inscrição, prova e resultado. Coloque um lembrete uma semana antes de cada uma."),
    ],
  },
  {
    id: "redacao", title: "Redação do Enem, parte por parte", summary: "Monte um texto com tese, argumentos e proposta de intervenção sem decorar modelo.",
    pillar: "educacao", kind: "Curso", format: "Online", effort: "6 horas", audiences: ["jovem"], interests: ["educacao"], org: "Cursinho Popular Ponte",
    offers: ["Quatro aulas curtas", "Um exercício em cada etapa"],
    steps: [
      step("Saber como a nota é formada", "São cinco competências de até 200 pontos: domínio da norma escrita, compreensão do tema, organização dos argumentos, coesão e proposta de intervenção.",
        quiz("Qual é a nota máxima?", ["100", "500", "1.000"], 2, "Cinco competências de 200 pontos somam 1.000.")),
      step("Escrever a tese", "A tese é a sua resposta ao tema em uma frase. Se alguém puder discordar dela, é um bom sinal: existe algo a defender."),
      step("Sustentar com argumentos", "Use dois parágrafos, um argumento em cada. Dados, livros, músicas e história servem de apoio, desde que você explique a ligação com o tema."),
      step("Propor uma intervenção", "Responda: quem faz, o que faz, como faz e para quê. A proposta precisa respeitar os direitos humanos.",
        quiz("Qual proposta está mais completa?", ["O governo deve agir", "O Ministério da Educação deve formar professores, com cursos anuais, para aplicar o ensino de história africana", "As pessoas precisam se conscientizar"], 1, "Ela diz quem faz, o que faz, como faz e com qual objetivo.")),
    ],
  },
  {
    id: "bolsa-idiomas", title: "Bolsa para curso de inglês", summary: "Bolsa integral para estudantes da rede pública, com aulas à noite.",
    pillar: "educacao", kind: "Bolsa", format: "Online", effort: "6 meses", audiences: ["jovem"], interests: ["educacao", "primeiro-emprego"], org: "Escola Travessia Idiomas",
    spots: 40, closesInDays: 12, action: "inscricao",
    offers: ["Curso e material sem custo", "Conversação semanal em grupos pequenos", "Certificado ao final"], requirements: ["Estudar ou ter estudado em escola pública", "Acesso à internet duas noites por semana"],
    steps: [
      step("Ler o regulamento", "Confira carga horária, regra de faltas e o que pode cancelar a bolsa. São três pontos que evitam surpresa."),
      step("Enviar a inscrição", "Use o botão desta página. Tenha em mãos o nome da escola e o ano em que você está ou terminou."),
      step("Fazer o nivelamento", "O teste serve para achar sua turma, não para eliminar. Responda só o que souber."),
    ],
  },
  {
    id: "bolsa-tecnico", title: "Bolsa para curso técnico em energia solar", summary: "Formação com prática em laboratório e auxílio para transporte.",
    pillar: "educacao", kind: "Bolsa", format: "Presencial", effort: "10 meses", audiences: ["jovem", "adulto"], minAge: 16, interests: ["educacao", "desenvolvimento-profissional", "primeiro-emprego"],
    org: "Centro Técnico Sol Nascente", place: "Unidade Centro, perto do terminal de ônibus", spots: 25, closesInDays: 20, action: "inscricao", pay: "Auxílio de R$ 220 por mês para transporte",
    choices: { label: "Turno", options: [{ name: "Manhã", detail: "Segunda a quinta, das 8h às 11h" }, { name: "Noite", detail: "Segunda a quinta, das 19h às 22h" }] },
    offers: ["Aulas práticas desde o primeiro mês", "Uniforme e equipamento de proteção"], requirements: ["Ensino fundamental completo", "16 anos ou mais"],
    steps: [
      step("Conhecer a profissão", "Quem instala painéis trabalha em equipe, em altura e com eletricidade. Há vagas em instalação, manutenção e projeto."),
      step("Fazer a inscrição", "Escolha o turno que cabe na sua rotina. Pense no tempo de deslocamento antes de decidir."),
      step("Participar da aula aberta", "Leve documento com foto e suas dúvidas. Quem tem menos de 18 anos vai com um responsável."),
    ],
  },
  {
    id: "logica", title: "Lógica e programação para começar", summary: "Trilha introdutória para quem nunca programou. Funciona no celular.",
    pillar: "educacao", kind: "Curso", format: "Online", effort: "20 horas", audiences: ["jovem", "adulto"], interests: ["desenvolvimento-profissional", "inclusao-digital", "educacao"], org: "Coletivo Código Preto",
    offers: ["Quatro aulas com exercício", "Um projeto para colocar no portfólio"],
    steps: [
      step("Pensar em passos", "Um algoritmo é uma sequência de passos que resolve um problema. Receita de bolo e caminho até o trabalho são algoritmos.",
        quiz("Qual destes é um algoritmo?", ["Uma foto", "O passo a passo para trocar uma lâmpada", "Uma lista de convidados"], 1, "Tem começo, ordem e um resultado esperado.")),
      step("Variáveis e decisões", "Uma variável guarda um valor com nome, como saldo = 50. Uma decisão usa esse valor: se saldo for maior que 30, compre; senão, espere.",
        quiz("Com saldo = 20, o que acontece na regra acima?", ["Compra", "Espera", "Dá erro"], 1, "20 não é maior que 30, então vale o senão.")),
      step("Repetições", "Um laço repete uma ação enquanto uma condição for verdadeira. Ele evita escrever a mesma linha cem vezes."),
      step("Projeto final", "Crie no papel uma calculadora de troco: entram o preço e o valor pago, sai o troco. Depois, teste com três valores diferentes."),
    ],
  },
  {
    id: "planilhas", title: "Planilhas para o trabalho e para o negócio", summary: "Somas, filtros e controle de caixa em uma planilha feita por você.",
    pillar: "educacao", kind: "Curso", format: "Online", effort: "8 horas", audiences: ["adulto", "jovem"], minAge: 16, interests: ["desenvolvimento-profissional", "inclusao-digital", "empreendedorismo"], org: "Oficina Digital Maré Alta",
    steps: [
      step("Conhecer linhas, colunas e células", "Cada célula tem um endereço: B3 é a coluna B, linha 3. Crie quatro colunas: data, descrição, entrada e saída."),
      step("Somar sem calculadora", "Escreva =SOMA(C2:C30) e a planilha soma tudo entre C2 e C30. Se mudar um valor, o total muda junto.",
        quiz("O que =SOMA(D2:D10) faz?", ["Soma só D2 e D10", "Soma de D2 até D10", "Conta quantas linhas existem"], 1, "Os dois pontos indicam um intervalo inteiro.")),
      step("Filtrar e ordenar", "Use o filtro para ver só as saídas do mês. Ordene pelo valor e descubra seus três maiores gastos."),
      step("Montar seu controle", "Lance uma semana real de entradas e saídas. Na sexta, confira se o total bate com o dinheiro que você tem."),
    ],
  },
  {
    id: "financas", title: "Dinheiro organizado no fim do mês", summary: "Entenda para onde vai o dinheiro, negocie dívidas e comece uma reserva.",
    pillar: "educacao", kind: "Curso", format: "Online", effort: "3 horas", audiences: ["adulto", "jovem"], minAge: 16, interests: ["educacao", "empreendedorismo", "assistencia-social"],
    steps: [
      step("Anotar por uma semana", "Escreva todo gasto, até o café. A ideia é enxergar, sem cortar nada ainda."),
      step("Separar em três grupos", "Contas fixas, dia a dia e desejos. Se as contas fixas passam de metade da renda, comece por elas."),
      step("Negociar dívidas", "Comece pela que tem o juro mais alto. Peça o valor total por escrito antes de aceitar qualquer parcela.",
        quiz("Qual dívida costuma crescer mais rápido?", ["Rotativo do cartão de crédito", "Conta de luz atrasada", "Crediário sem juros"], 0, "O rotativo está entre os juros mais altos do mercado. Vale trocar por um parcelamento mais barato.")),
      step("Começar a reserva", "Guarde um valor pequeno e fixo no dia em que o dinheiro entra. A meta inicial é um mês de contas fixas."),
    ],
  },
  {
    id: "eja", title: "Voltar a estudar: ensino fundamental e médio", summary: "Como funciona a EJA, o que muda na rotina e como fazer a matrícula.",
    pillar: "educacao", kind: "Guia", format: "Online", effort: "25 min", audiences: ["adulto", "idoso"], interests: ["educacao"],
    steps: [
      step("Conhecer as modalidades", "A EJA é gratuita na rede pública. Existem turmas à noite, a distância e mistas, conforme a cidade. A idade mínima é 15 anos para o fundamental e 18 para o médio."),
      step("Entender o Encceja", "É uma prova gratuita para quem não terminou os estudos na idade esperada. Se passar em todas as áreas, você pode pedir o certificado.",
        quiz("Quem passa em só uma parte do Encceja...", ["Perde tudo", "Aproveita a parte em que passou", "Precisa voltar ao primeiro ano"], 1, "Você pode pedir uma declaração parcial e refazer só o que faltou.")),
      step("Reunir o histórico escolar", "Peça na última escola em que estudou. Se ela fechou, a secretaria de educação indica onde está o arquivo."),
      step("Procurar uma escola próxima", "Leve documento com foto, CPF e comprovante de endereço. Sem histórico, a escola pode fazer uma avaliação para definir sua série."),
    ],
  },

  // Pessoas idosas
  {
    id: "celular", title: "Celular sem mistério", summary: "Mensagens, fotos e chamadas de vídeo, com calma e em turma pequena.",
    pillar: "educacao", kind: "Curso", format: "Presencial", effort: "4 encontros", audiences: ["idoso"], interests: ["inclusao-digital", "educacao"], org: "Casa de Convivência Baobá", place: "Sala 2, térreo, com rampa",
    spots: 12, action: "inscricao", sessions: [{ weekday: 2, time: "14:00" }, { weekday: 4, time: "9:30" }], weeks: 2,
    offers: ["Uma pessoa de apoio para cada três alunos", "Apostila com letra grande"], requirements: ["Levar o próprio celular e o carregador"],
    steps: [
      step("Ajustar o aparelho", "Abra Configurações e procure Tela. Aumente o tamanho da letra e o brilho até ficar confortável."),
      step("Mensagens e fotos", "Abra a conversa, toque no desenho da câmera e escolha uma foto. Antes de enviar, confira o nome no alto da tela."),
      step("Chamadas de vídeo", "Toque no desenho da filmadora. Apoie o celular em um copo, na altura dos olhos, com a luz na sua frente."),
      step("Proteger o celular", "Crie uma senha para a tela. Não use sua data de nascimento nem 1234."),
    ],
  },
  {
    id: "golpes", title: "Golpes no celular: aprenda a reconhecer", summary: "Falso parente, falso banco e prêmio que não existe. Veja os sinais e o que fazer.",
    pillar: "educacao", kind: "Guia", format: "Online", effort: "15 min", audiences: ["idoso", "adulto"], interests: ["inclusao-digital", "direitos"],
    steps: [
      step("Reconhecer a pressa", "Quase todo golpe tem pressa. “É agora”, “não conte a ninguém”, “sua conta será bloqueada”. Se apertarem você, desligue.",
        quiz("Seu filho manda mensagem de um número novo e pede dinheiro. O que fazer primeiro?", ["Transferir, porque é urgente", "Pedir a chave Pix", "Ligar para o número antigo dele"], 2, "Ligue para o número que você já conhece. Se for verdade, ele confirma em um minuto.")),
      step("Proteger as senhas", "Banco não liga pedindo senha, código recebido por mensagem ou instalação de aplicativo. Se pedirem, é golpe."),
      step("Agir se aconteceu", "Ligue para o banco pelo número que está no cartão e peça a contestação do Pix. Depois, registre um boletim de ocorrência. Não é motivo de vergonha."),
    ],
  },
  {
    id: "govbr", title: "Serviços públicos pelo celular", summary: "Crie sua conta gov.br e use para benefícios, documentos e consultas.",
    pillar: "educacao", kind: "Guia", format: "Online", effort: "25 min", audiences: ["idoso", "adulto"], interests: ["inclusao-digital", "direitos", "assistencia-social"],
    steps: [
      step("Criar a conta", "Baixe o aplicativo gov.br na loja oficial do celular. Tenha o CPF em mãos. A conta é gratuita."),
      step("Entender os níveis", "A conta pode ser bronze, prata ou ouro. Quanto maior o nível, mais serviços. O reconhecimento do rosto costuma aumentar o nível."),
      step("Usar o primeiro serviço", "Comece por um simples: ver suas vacinas no Meu SUS Digital ou o extrato no Meu INSS.",
        quiz("Alguém se oferece para “cuidar” da sua senha gov.br. O que fazer?", ["Recusar e guardar só com você", "Aceitar, se for simpático", "Mandar por mensagem"], 0, "Com essa senha, outra pessoa pode usar serviços e fazer pedidos em seu nome.")),
    ],
  },
  {
    id: "ler-escrever", title: "Ler e escrever com confiança", summary: "Turma de alfabetização para adultos, a partir de palavras do dia a dia.",
    pillar: "educacao", kind: "Curso", format: "Presencial", effort: "5 meses", audiences: ["idoso", "adulto"], interests: ["educacao", "comunidade"], org: "Círculo de Leitura Raiz", place: "Salão da associação de moradores",
    spots: 15, action: "inscricao", sessions: [{ weekday: 1, time: "18:30" }, { weekday: 3, time: "18:30" }], weeks: 2,
    offers: ["Material sem custo", "Lanche no intervalo", "Espaço para crianças durante a aula"], requirements: ["Nenhum documento escolar é necessário"],
    steps: [
      step("Conversar com a professora", "O primeiro encontro é uma conversa. Conte o que você quer ler: a Bíblia, o letreiro do ônibus, as mensagens dos netos."),
      step("Aprender com palavras suas", "A turma parte de palavras que você já fala. Nome, comida, rua, trabalho."),
      step("Escrever um bilhete", "Escreva para alguém de quem você gosta. Pode ser uma linha só."),
    ],
  },
];
