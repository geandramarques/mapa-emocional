// Configuração do Firebase do projeto mapa-emocional.
// Essas chaves podem ser públicas: quem protege os dados são as regras do Firestore.
export const firebaseConfig = {
  apiKey: "AIzaSyBlAUfu8gnhmoi1zVzylzBg7SSAADvF0U4",
  authDomain: "mapa-emocional-87146.firebaseapp.com",
  projectId: "mapa-emocional-87146",
  storageBucket: "mapa-emocional-87146.firebasestorage.app",
  messagingSenderId: "241267336125",
  appId: "1:241267336125:web:4520989031846b8cc728d4"
};

// ---------------------------------------------------------------
// MAPA (L1 a L4)
// ---------------------------------------------------------------
// L3: "O que você sente neste trecho?" (as chaves são gravadas no banco; os textos podem mudar)
export const FEELINGS = [
  { key: "tranquilidade", label: "Tranquilidade ou calma", color: "#1f77b4" },
  { key: "conforto",      label: "Conforto ou bem-estar",  color: "#2ca02c" },
  { key: "alerta",        label: "Alerta ou atenção",      color: "#e6b800" },
  { key: "desconforto",   label: "Desconforto",            color: "#ff7f0e" },
  { key: "medo",          label: "Medo",                   color: "#d62728" },
  { key: "raiva",         label: "Raiva ou indignação",    color: "#8c2d7a" },
  { key: "outra",         label: "Outra, qual?",           color: "#555555" }
];   // sem "Prefiro não responder" de propósito: o sentimento é o dado central do mapa
// L4: escala de atenção
export const ATTENTION = [
  { key: "1", label: "1 – Muito distraída" },
  { key: "2", label: "2 – Distraída" },
  { key: "3", label: "3 – Nem distraída nem atenta" },
  { key: "4", label: "4 – Atenta" },
  { key: "5", label: "5 – Muito atenta" }
];   // sem "Prefiro não responder": pergunta obrigatória do trecho
// Horário do trecho (mesmos períodos da pergunta C3; as chaves são gravadas no banco)
export const PERIODOS = [
  { key: "madrugada",    label: "Madrugada",       faixa: "4h30 às 6h" },
  { key: "inicio_manha", label: "Início da manhã", faixa: "6h às 8h" },
  { key: "manha",        label: "Manhã",           faixa: "8h às 12h" },
  { key: "tarde",        label: "Tarde",           faixa: "12h às 18h" },
  { key: "inicio_noite", label: "Início da noite", faixa: "18h às 21h" },
  { key: "noite",        label: "Noite",           faixa: "21h à 0h" }
];

export const MAP_TEXTS = {
  L1: "Indique no mapa a linha de ônibus que você usa.",
  L1_ajuda: "Busque pelo número ou pelo nome e marque na lista. A linha aparece no mapa. Pode indicar mais de uma.",
  L2: "Marque no mapa o trecho da viagem sobre o qual você quer falar, do ponto onde embarca ao ponto onde desce.",
  Lh: "Em que horário você embarca neste trecho?",
  Lh_ajuda: "Se você faz este trecho em outro horário, poderá responder de novo depois de salvar.",
  L3: "O que você sente neste trecho, nesse horário?",
  L3_ajuda: "Escolha a principal.",
  L4: "Neste trecho, você costuma estar mais distraída ou mais atenta?",
  comentario: "Quer contar algo mais sobre este trecho? (opcional)"
};

// Centro inicial do mapa (Uberlândia-MG)
export const MAP_CENTER = [-18.9186, -48.2772];
export const MAP_ZOOM = 13;

// Fotos da rua (Mapillary): aparecem ao marcar embarque/descida e no painel.
// Para DESLIGAR as fotos, apague o token e deixe só as aspas vazias: ''
export const MAPILLARY_TOKEN = 'MLY|40696037523375290|de292dc567e284224e47e04ad13a18d3';

// ---------------------------------------------------------------
// TELA DE ABERTURA: resumo curto mostrado antes do termo completo
// ---------------------------------------------------------------
export const TITULO = "Como você se sente no transporte público de Uberlândia?";
export const RESUMO = [
  "<b>Se você é mulher e usa ônibus em Uberlândia, queremos ouvir você!</b> Sua experiência vai ajudar a entender como as mulheres se sentem no transporte público da cidade.",
  "Leva cerca de <b>15 minutos</b>: algumas perguntas e depois marcar lugares e trajetos num mapa.",
  "É <b>anônima</b>: não pedimos nome nem documentos. Se quiser deixar um contato no final, ele fica guardado separado das suas respostas.",
  "É <b>voluntária</b>, sem despesa nem remuneração, e você pode desistir a qualquer momento.",
  "Os dados serão usados <b>unicamente para produção científica</b>.",
  "Dúvidas ou reclamações: Prof. Dr. João Vitor Meza Bravo, telefone 34 3239-4381."
];

// Termo completo (RCLE). Cada item é um parágrafo.
export const RCLE = [
  "Você está sendo convidada a participar da pesquisa intitulada “PERCEPÇÃO DE INSEGURANÇA DAS MULHERES NO TRANSPORTE PÚBLICO DE UBERLÂNDIA (MG)”, sob a responsabilidade dos pesquisadores Geandra Marques Carlos, Prof. Dr. João Vitor Meza Bravo e Profª. Drª. Silvana Philippi Camboim.",
  "Nesta pesquisa nós estamos buscando identificar e representar os elementos que tornam o transporte público – ônibus, trajetos, pontos e terminais – um ambiente inseguro para as mulheres.",
  "Sua participação é voluntária, sem nenhuma despesa ou remuneração, e se dará por meio do preenchimento das questões disponibilizadas na próxima página. O preenchimento do formulário demora cerca de 15 minutos e você poderá desistir a qualquer momento. Garantimos o sigilo e confidencialidade de todos os dados, bem como o anonimato das respostas dos participantes. Os dados coletados serão utilizados unicamente para produção científica.",
  "Nós, pesquisadores, atenderemos as orientações das Resoluções nº 466/2012, Capítulo XI, Item Xl.2: f e nº 510/2016, Capítulo VI, Art. 28: IV - manter os dados da pesquisa em arquivo, físico ou digital, sob sua guarda e responsabilidade, por um período mínimo de 5 (cinco) anos após o término da pesquisa. É compromisso do pesquisador responsável a divulgação dos resultados da pesquisa, em formato acessível ao grupo ou população que foi pesquisada (Resolução CNS nº 510 de 2016, Artigo 3º, Inciso IV). Os resultados da pesquisa serão publicados e ainda assim a sua identidade será preservada.",
  "Em qualquer momento, caso tenha qualquer dúvida ou reclamação a respeito da pesquisa, você poderá entrar em contato com o professor Dr. João Vitor Meza Bravo por meio do telefone 34 3239-4381 ou através do endereço Av. João Naves de Ávila, 2121 - Bairro Santa Mônica no campus Santa Mônica - Bloco 1H - Sala 1H35."
];

// Pergunta de consentimento (aparece logo abaixo do resumo)
export const CONSENT_PERGUNTA = "Após ter lido e compreendido o termo de consentimento acima, você concorda em participar voluntariamente da pesquisa?";
export const CONSENT_RESPOSTA = "Afirmo que aceito participar do projeto citado acima, voluntariamente, após ter sido devidamente esclarecido.";

// ---------------------------------------------------------------
// QUESTIONÁRIO
// Texto mostrado no topo do questionário
export const QUEST_INTRO = "Obrigada por aceitar participar. As próximas perguntas tratam do seu perfil e dos seus hábitos de deslocamento de ônibus. Todas as perguntas têm a opção ‘Prefiro não responder’, e você pode parar a qualquer momento. Não existem respostas certas ou erradas. Suas respostas são anônimas.";

// Tipos: "secao" (título/texto, não é pergunta), "unica", "multipla", "texto", "textoLongo",
//        "grade" (várias linhas com a mesma escala), "contato" (guardado SEPARADO das respostas)
// outro: "Outro, qual?"  -> adiciona essa opção com campo para escrever
// se: { id: "c13", valor: "Sim" } -> só aparece se a pergunta c13 tiver essa resposta
// Todas as perguntas são obrigatórias e ganham a opção "Prefiro não responder" automaticamente
//   (obrigatoria: false -> deixa de ser obrigatória; semPNR: true -> não acrescenta "Prefiro não responder").
// O questionário é dividido em telas: cada "secao" começa uma tela nova.
// novaPagina: true -> a pergunta começa uma tela nova; mesmaPagina: true (numa secao) -> não quebra a tela
// id: vira o nome da coluna no CSV
const PNR = "Prefiro não responder";

export const QUESTIONS = [
  { tipo: "secao", titulo: "Perfil" },
  { id: "a1", tipo: "unica", texto: "Qual é a sua faixa etária?",
    opcoes: ["18 a 24 anos", "25 a 34 anos", "35 a 44 anos", "45 a 54 anos", "55 a 64 anos", "65 anos ou mais", PNR] },
  { id: "a2", tipo: "unica", texto: "Qual é a sua cor ou raça?",
    ajuda: "Categorias do IBGE. Pergunta utilizada apenas para analisar desigualdades nas experiências.",
    opcoes: ["Branca", "Preta", "Parda", "Amarela", "Indígena", PNR] },
  { id: "a3", tipo: "unica", texto: "Qual é a sua escolaridade?",
    opcoes: ["Ensino fundamental incompleto", "Ensino fundamental completo", "Ensino médio completo",
             "Ensino superior incompleto", "Ensino superior completo", "Pós-graduação", PNR] },
  { id: "a4", tipo: "unica", texto: "Qual é a renda mensal aproximada da sua família?",
    opcoes: ["Até 1 salário mínimo", "Mais de 1 até 3", "Mais de 3 até 5", "Mais de 5 até 10",
             "Mais de 10 salários mínimos", PNR] },
  { id: "a5", tipo: "unica", texto: "Em qual setor de Uberlândia você mora?",
    opcoes: ["Central", "Norte", "Sul", "Leste", "Oeste", "Distritos ou zona rural de Uberlândia", PNR] },

  { tipo: "secao", titulo: "Experiência com mapas e tecnologia" },
  { id: "b1", tipo: "unica", texto: "Com que frequência você usa mapas digitais, por exemplo aplicativos de rotas ou de corrida?",
    opcoes: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Muito frequentemente"] },
  { id: "b2", tipo: "unica", texto: "Que nível de experiência você considera ter com a leitura de mapas?",
    opcoes: ["Nenhum", "Baixo", "Médio", "Alto"] },
  { id: "b3", tipo: "unica", texto: "Você tem alguma dificuldade em distinguir cores que possa influenciar o uso de mapas?",
    opcoes: ["Não", "Sim", "Não sei informar", PNR] },
  { id: "b4", tipo: "unica", texto: "Qual aparelho você está usando para responder?",
    opcoes: ["Celular", "Computador (desktop ou notebook)", "Tablet"] },

  { tipo: "secao", titulo: "Deslocamento de ônibus e percepção" },
  { id: "c1", tipo: "unica", texto: "Há quanto tempo você usa o transporte coletivo em Uberlândia?",
    opcoes: ["Menos de 6 meses", "De 6 meses a 1 ano", "De 1 a 3 anos", "De 3 a 5 anos", "Mais de 5 anos"] },
  { id: "c2", tipo: "unica", texto: "Em uma semana comum, em quantos dias você usa o ônibus?",
    opcoes: ["Menos de 1 dia", "1 a 2 dias", "3 a 4 dias", "5 a 6 dias", "Todos os dias"] },
  { id: "c3", tipo: "multipla", texto: "Em quais horários você costuma pegar o ônibus?", ajuda: "Pode marcar mais de uma opção.",
    opcoes: ["Madrugada (4:30h às 6h)", "Início da manhã (6h às 8h)", "Manhã (8h às 12h)", "Tarde (12h às 18h)",
             "Início da noite (18h às 21h)", "Noite (21h às 00h)"] },
  { id: "c4", tipo: "multipla", texto: "Para quais finalidades você mais usa o ônibus?", ajuda: "Pode marcar mais de uma opção.",
    opcoes: ["Trabalho", "Estudo", "Compras ou serviços", "Saúde", "Lazer ou atividades sociais",
             "Cuidado de familiares ou de outras pessoas"], outro: "Outra, qual?" },
  { id: "c5", tipo: "textoLongo", texto: "Cite, se quiser, as linhas de ônibus que você mais utiliza (número ou nome, até cinco).",
    ajuda: "Se não souber o número, pode escrever “Não sei informar o número”. O trajeto você poderá indicar no mapa, na próxima etapa." },
  { id: "c6", tipo: "unica", texto: "Para chegar ao seu destino, quantos ônibus você costuma pegar na mesma viagem?",
    ajuda: "Se variar, marque o que acontece com mais frequência. Conte também as trocas nos terminais.",
    opcoes: ["Um", "Dois", "Três ou mais"] },
  { id: "c7", tipo: "unica", texto: "Quanto tempo você costuma esperar pelo ônibus?",
    opcoes: ["Até 5 minutos", "De 6 a 15 minutos", "De 16 a 30 minutos", "Mais de 30 minutos"], outro: "Outro, qual?" },
  { id: "c8", tipo: "unica", texto: "Em geral, como é a lotação do ônibus no horário em que você viaja?",
    opcoes: ["Com muitos assentos livres", "Com alguns assentos livres", "Cheio, com pessoas em pé", "Superlotado", PNR], outro: "Outro, qual?" },
  { id: "c9", tipo: "unica", texto: "Com que frequência você mudou de linha, de ponto, de horário ou deixou de fazer uma viagem por se sentir insegura?",
    opcoes: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Sempre", PNR] },
  { id: "c10", tipo: "multipla", texto: "Você costuma adotar alguma destas estratégias ao usar o ônibus?", ajuda: "Pode marcar mais de uma opção.",
    opcoes: ["Compartilho minha localização com alguém", "Aviso alguém quando embarco ou quando chego",
             "Evito usar fones de ouvido ou uso em volume baixo", "Viajo acompanhada",
             "Escolho onde sentar ou ficar dentro do ônibus", "Mudo de ponto, de linha ou de horário",
             "Escolho roupas pensando em evitar assédio", "Evito pontos isolados ou pouco iluminados",
             "Uso aplicativo ou táxi em certos horários ou trajetos", "Levo celular ou outro meio de pedir ajuda",
             "Não adoto estratégias específicas", PNR], outro: "Outra, qual?" },
  { id: "c11", tipo: "grade", novaPagina: true,
    texto: "Quanto cada condição abaixo influencia a sua sensação de insegurança ao usar o ônibus?",
    colunas: ["1", "2", "3", "4", "5", "Não sei ou não se aplica"],
    legenda: "1 = Não influencia · 2 = Pouco · 3 = Moderadamente · 4 = Muito · 5 = Muitíssimo",
    linhas: [
      "Iluminação insuficiente ou ausente no ponto, no terminal ou no caminho",
      "Baixa visibilidade (muros, curvas, obstáculos visuais)",
      "Pouco movimento de pessoas ou local isolado",
      "Terrenos vazios ou imóveis abandonados",
      "Pouco comércio ou poucas fachadas com portas e janelas para a rua",
      "Calçadas, travessias, pontos ou mobiliário mal conservados",
      "Ausência de abrigo ou de assentos no ponto",
      "Ausência de policiamento ou de vigilância",
      "Longa espera ou atraso do ônibus",
      "Ônibus lotado",
      "Comportamento de outros passageiros ou de pessoas no local",
      "Trânsito intenso ou veículos em alta velocidade na travessia"
    ] },
  { id: "c12", tipo: "textoLongo", texto: "Quais condições ou situações fazem você se sentir mais confortável ou tranquila ao usar o ônibus?" },

  { id: "c_bloco", tipo: "unica", novaPagina: true, semPNR: true,
    texto: "As próximas perguntas são opcionais e tratam de situações de assédio ou violência no uso do ônibus. Você pode pular este bloco inteiro sem nenhum prejuízo. Não pedimos descrição detalhada, comprovação nem identificação de pessoas envolvidas.",
    ajuda: "Se precisar de apoio: Central de Atendimento à Mulher – Ligue 180 (gratuito, 24 horas). Em emergência, ligue 190.",
    opcoes: ["Quero responder", "Prefiro pular este bloco"] },
  { id: "c13", tipo: "unica", se: { id: "c_bloco", valor: "Quero responder" },
    texto: "Você já passou por alguma situação de assédio ou violência ao usar o ônibus em Uberlândia, no ponto, no terminal, no caminho até eles ou dentro do veículo?",
    opcoes: ["Sim", "Não", PNR] },
  { id: "c14", tipo: "multipla", se: { id: "c13", valor: "Sim" },
    texto: "De que tipo?", ajuda: "Pode marcar mais de uma opção, sem necessidade de detalhar.",
    opcoes: ["Comentários, “cantadas” ou assédio verbal", "Gestos ou exposição obscena", "Ser seguida ou perseguida",
             "Toque sem consentimento", "Ameaça ou agressão", "Roubo ou tentativa de roubo", "Outra", PNR] },
  { id: "c15", tipo: "multipla", se: { id: "c13", valor: "Sim" },
    texto: "Em qual situação aconteceu?", ajuda: "Pode marcar mais de uma opção, sem necessidade de detalhar.",
    opcoes: ["Esperando em ponto de ônibus", "Em terminal ou integração", "Dentro do ônibus",
             "Embarcando ou desembarcando", "No caminho a pé até ou desde o ponto", PNR] },
  { id: "c16", tipo: "unica", se: { id: "c_bloco", valor: "Quero responder" },
    texto: "Você já ouviu relatos de outras mulheres sobre situações desse tipo no uso do ônibus em Uberlândia?",
    opcoes: ["Sim", "Não", PNR] },

  { tipo: "secao", titulo: "Interesse e recontato" },
  { id: "d1", tipo: "unica",
    texto: "Você autoriza que a equipe guarde um meio de contato para convidar você para outras etapas deste mesmo projeto?",
    opcoes: ["Sim", "Não"] },
  { id: "d2", tipo: "unica", se: { id: "d1", valor: "Sim" },
    texto: "Podemos entrar em contato para convidar você para uma entrevista, depois do acompanhamento de uma viagem de ônibus que você já faria? Uma pesquisadora acompanha você nessa viagem e, depois, conversa com você por 15 a 25 minutos. Você pode recusar ou interromper a qualquer momento.",
    opcoes: ["Sim, posso ser convidada para a entrevista após o acompanhamento da viagem.", "Não, prefiro não participar desta etapa."] },
  // contato só para quem aceitou ser convidada para a entrevista (Sim na d1 e Sim na d2)
  { id: "d4", tipo: "contato", se: { id: "d2", valor: "Sim, posso ser convidada para a entrevista após o acompanhamento da viagem." },
    texto: "Qual meio de contato você prefere?",
    ajuda: "Informe um único meio de contato (por exemplo, telefone/WhatsApp ou e-mail). Ele fica guardado separado das suas respostas." },
  { id: "d5", tipo: "unica", texto: "Você gostaria de receber a síntese dos resultados?",
    // "Sim, por este contato" só aparece se o campo de contato (d4) foi preenchido
    opcaoSeContato: { opcao: "Sim, por este contato", contato: "d4" },
    opcoes: ["Sim, por este contato", "Sim, por acesso a uma página sem cadastro", "Não"] },

  { tipo: "secao", titulo: "Para finalizar", mesmaPagina: true },
  { id: "f1", tipo: "textoLongo", texto: "Há algo mais que você gostaria de comentar sobre o tema?" }
];

// ---------------------------------------------------------------
// TELA DE CONFIRMAÇÃO (entre o questionário e o mapa)
// Deixe VIDEO_URL vazio ("") enquanto o vídeo não estiver pronto: a frase do vídeo some.
// ---------------------------------------------------------------
export const VIDEO_URL = "";
export const EMAIL_PESQUISADORA = "geandramarques@ufu.br";
