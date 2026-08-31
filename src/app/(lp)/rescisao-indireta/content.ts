import type { CaseItem } from "@/components/lp/sections/CasesList";
import type { FaqItem } from "@/components/lp/sections/Faq";
import type { Pillar } from "@/components/lp/sections/Pillars";
import type { ProcessStep } from "@/components/lp/sections/ProcessSteps";
import type { StatItem } from "@/components/lp/sections/Stats";
import { lawyers, socialProof, waLink } from "@/lib/site";

const whatsapp = lawyers.luiz.whatsapp;

export const genericWhatsappHref = waLink(
  whatsapp,
  "Olá, Dr. Luiz. Vim pelo site sobre rescisão indireta e quero saber se posso sair do meu emprego sem perder meus direitos."
);

export const headerLinks = [
  { label: "O Que É", href: "#entenda" },
  { label: "Seu Caso", href: "#casos" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Advogado", href: "#advogado" },
  { label: "Perguntas Frequentes", href: "#faq" },
];

export const hero = {
  image: "/images/hero-rescisao.jpg",
  imageAlt: "Trabalhador exausto sentado em ambiente de trabalho ao final do expediente",
  title:
    "Sua empresa descumpre a lei? Você pode sair do emprego sem perder nenhum direito",
  subtitle:
    "A rescisão indireta permite encerrar o contrato de trabalho por falta grave do empregador e receber as mesmas verbas de uma demissão sem justa causa.",
  ctaLabel: "Falar com o Dr. Luiz agora",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz. Estou sofrendo irregularidades no trabalho e quero saber se tenho direito a pedir rescisão indireta sem perder meus direitos trabalhistas."
  ),
};

export const editorialIntro = {
  id: "entenda",
  title: "Rescisão indireta: a justa causa aplicada contra o empregador",
  text: "Rescisão indireta é o pedido judicial que permite ao trabalhador com registro em carteira encerrar o contrato de trabalho quando o empregador comete uma falta grave, prevista no artigo 483 da CLT. É conhecida como a justa causa ao contrário: em vez de o empregador demitir o funcionário por justa causa, é o funcionário quem rompe o contrato por culpa do empregador. Reconhecida a rescisão indireta, o trabalhador tem direito às mesmas verbas de uma demissão sem justa causa: aviso prévio, 13º salário proporcional, férias vencidas e proporcionais acrescidas de um terço, multa de 40% sobre o FGTS, saque do FGTS e acesso ao seguro-desemprego.",
  ctaLabel: "Quero entender se meu caso se enquadra",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz. Li sobre a rescisão indireta no site e quero entender se o meu caso se enquadra no artigo 483 da CLT."
  ),
  leftImage: {
    src: "/images/editorial-livros.jpg",
    alt: "Livros de legislação trabalhista organizados em estante de escritório de advocacia",
  },
  rightImage: {
    src: "/images/editorial-justica.jpg",
    alt: "Estátua da justiça representando o direito trabalhista do empregado",
  },
};

export const proofStrip = {
  headline: "Um escritório que atua há 30 anos ao lado do trabalhador",
  items: [
    "30 anos de atuação",
    "260+ avaliações 5 estrelas no Google",
    "Atendimento em todo o Brasil",
  ],
  href: socialProof.googleReviewsUrl,
};

export const darkSplit = {
  title: "Aguentar calado, um dia após o outro, por medo de perder tudo",
  paragraphs: [
    "O salário atrasa, o FGTS não cai na conta, os gritos e humilhações fazem parte da rotina. Você chega em casa esgotado, sem saber até quando vai suportar essa condição.",
    "A vontade de sair é grande, mas o medo é maior: pedir demissão significa abrir mão da multa de 40% do FGTS, do saque do fundo e do seguro-desemprego. Então você fica, mesmo sabendo que está sendo prejudicado todos os dias.",
    "A lei prevê uma saída para essa armadilha. Quando o empregador comete falta grave, o trabalhador pode pedir a rescisão indireta e romper o contrato preservando as mesmas verbas de uma demissão sem justa causa.",
  ],
  ctaLabel: "Quero sair sem perder meus direitos",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz. Estou aguentando uma situação irregular no trabalho por medo de perder meus direitos. Quero saber se a rescisão indireta é o caminho para o meu caso."
  ),
  image: {
    src: "/images/editorial-caneta.jpg",
    alt: "Caneta sobre documento trabalhista representando o pedido de rescisão indireta",
  },
};

export const casesList: {
  id: string;
  title: string;
  intro: string;
  items: CaseItem[];
  ctaLabel: string;
  ctaHref: string;
} = {
  id: "casos",
  title: "Seu caso pode ser motivo de rescisão indireta",
  intro:
    "A lei prevê diversas situações em que o empregador comete falta grave. Veja se alguma delas descreve o que você está vivendo.",
  items: [
    {
      title: "Atraso reiterado de salário",
      description:
        "O pagamento do seu salário atrasa com frequência, mês após mês, comprometendo suas contas e seu planejamento. O atraso repetido é uma das faltas mais comuns reconhecidas pela Justiça do Trabalho.",
    },
    {
      title: "FGTS não depositado",
      description:
        "A empresa desconta o valor no papel, mas não realiza o depósito mensal do FGTS na sua conta vinculada. Isso reduz diretamente o valor que você teria disponível em uma futura rescisão ou emergência.",
    },
    {
      title: "Assédio moral ou humilhações",
      description:
        "Gritos, humilhações públicas, pressão excessiva ou tratamento desrespeitoso no ambiente de trabalho afetam sua saúde física e emocional. Esse tipo de conduta caracteriza falta grave do empregador.",
    },
    {
      title: "Desvio ou acúmulo de função sem pagamento extra",
      description:
        "Você exerce funções muito além do que foi contratado, ou acumula tarefas de outro cargo, sem receber a diferença salarial correspondente. Essa prática descumpre o contrato de trabalho firmado com você.",
    },
    {
      title: "Jornada exaustiva e horas extras não pagas",
      description:
        "Você trabalha além do horário contratado com frequência e as horas extras não aparecem no contracheque, ou são pagas por fora, sem os devidos reflexos. O desgaste físico se acumula sem a contrapartida devida.",
    },
    {
      title: "Condições de trabalho que colocam a saúde em risco",
      description:
        "Ambiente sem os cuidados mínimos de segurança, exposição a riscos sem equipamentos adequados ou negligência com sua integridade física. A lei protege o trabalhador exposto a esse tipo de risco.",
    },
  ],
  ctaLabel: "Meu caso é este, quero conversar",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz. Identifiquei minha situação entre os casos de rescisão indireta do site. Pode me orientar sobre o meu caso?"
  ),
};

export const stats: { items: StatItem[] } = {
  items: [
    { value: 30, suffix: "+", label: "anos de escritório" },
    { value: 10, suffix: "+", label: "anos de atuação do Dr. Luiz Henrique" },
    { value: 260, suffix: "+", label: "avaliações 5 estrelas no Google" },
  ],
};

export const processSteps: {
  id: string;
  title: string;
  intro: string;
  items: ProcessStep[];
  ctaLabel: string;
  ctaHref: string;
} = {
  id: "como-funciona",
  title: "Como funciona o pedido de rescisão indireta",
  intro:
    "O processo começa com uma conversa simples pelo WhatsApp. Veja as etapas até a ação na Justiça do Trabalho.",
  items: [
    {
      title: "Análise do caso e das provas",
      description:
        "Você conta o que está acontecendo pelo WhatsApp e envia o que já tiver: holerites, extratos do FGTS, mensagens, prints. Avaliamos se a situação se enquadra no artigo 483 da CLT.",
    },
    {
      title: "Organização das provas e estratégia",
      description:
        "Reunimos as provas disponíveis e, quando necessário, indicamos testemunhas e outros documentos que fortalecem o caso. Definimos juntos a estratégia mais adequada antes de qualquer ação.",
    },
    {
      title: "Ação na Justiça do Trabalho com acompanhamento integral",
      description:
        "Ingressamos com o pedido de rescisão indireta e acompanhamos cada etapa do processo. Você é informado em linguagem simples sobre andamentos e próximos passos.",
    },
  ],
  ctaLabel: "Quero iniciar a análise do meu caso",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz. Quero entender como funciona o processo de rescisão indireta e iniciar a análise do meu caso."
  ),
};

export const lawyerProfile = {
  id: "advogado",
  title: "Quem vai cuidar do seu caso",
  name: lawyers.luiz.name,
  credentials: `${lawyers.luiz.oab} | Direito do Trabalho`,
  paragraphs: lawyers.luiz.bio,
  photo: {
    src: lawyers.luiz.photo,
    alt: "Dr. Luiz Henrique Mendes Corrêa, advogado especialista em direito do trabalho",
  },
  ctaLabel: "Falar com o Dr. Luiz no WhatsApp",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz. Quero conversar diretamente com o senhor sobre a rescisão indireta do meu contrato de trabalho."
  ),
};

export const pillars: { title: string; items: Pillar[]; ctaLabel: string; ctaHref: string } = {
  title: "Por que contar com a HBM Advogados",
  items: [
    {
      title: "Experiência",
      description:
        "30 anos de escritório e mais de 10 anos de atuação do Dr. Luiz especificamente na área trabalhista, cuidando de casos como o seu.",
    },
    {
      title: "Atendimento humano",
      description:
        "Você é ouvido com atenção, sem julgamento, em uma conversa direta pelo WhatsApp sobre o que está vivendo no trabalho.",
    },
    {
      title: "Transparência",
      description:
        "Explicações em linguagem simples, sem juridiquês, e honorários apresentados com clareza antes de qualquer contratação.",
    },
  ],
  ctaLabel: "Quero ser atendido com esse cuidado",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz. Quero iniciar a análise do meu caso de rescisão indireta com atenção e transparência."
  ),
};

export const faq: { id: string; title: string; items: FaqItem[] } = {
  id: "faq",
  title: "Perguntas frequentes sobre rescisão indireta",
  items: [
    {
      question: "O que é rescisão indireta?",
      answer:
        "É o pedido judicial que permite ao trabalhador encerrar o contrato de trabalho quando o empregador comete uma falta grave, prevista no artigo 483 da CLT. Também chamada de justa causa ao contrário, ela garante ao trabalhador as mesmas verbas de uma demissão sem justa causa.",
    },
    {
      question: "Preciso continuar trabalhando durante o processo?",
      answer:
        "Em muitos casos, sim, até que a Justiça reconheça a rescisão indireta ou até que se avalie uma medida específica para o seu caso. A análise inicial do seu contrato e da sua rotina de trabalho ajuda a definir a melhor forma de conduzir essa fase, sempre considerando sua segurança e seus direitos.",
    },
    {
      question: "Que provas eu preciso reunir?",
      answer:
        "Holerites, extratos do FGTS, mensagens, prints de conversas, atestados médicos e testemunhas que confirmem a situação vivida contam como prova. Quanto mais documentado estiver o que você está passando, mais forte fica a construção do caso.",
    },
    {
      question: "O que recebo se a rescisão indireta for reconhecida?",
      answer:
        "As mesmas verbas de uma demissão sem justa causa: aviso prévio, 13º salário proporcional, férias vencidas e proporcionais com um terço, multa de 40% sobre o FGTS, saque do FGTS e acesso ao seguro-desemprego. Não há garantia de resultado, cada caso é avaliado individualmente pela Justiça do Trabalho.",
    },
    {
      question: "E se eu já pedi demissão antes de buscar ajuda?",
      answer:
        "Depois do pedido de demissão formalizado, o caminho jurídico muda e fica mais limitado. Por isso, o ideal é buscar orientação antes de tomar essa decisão, para entender todas as opções disponíveis no seu caso.",
    },
    {
      question: "O atendimento é online e como funcionam os honorários?",
      answer:
        "Sim, o atendimento é 100% online, do primeiro contato até o acompanhamento do processo, para trabalhadores de todo o Brasil. A primeira conversa é feita pelo WhatsApp, sem compromisso, e os honorários são apresentados com clareza antes de qualquer contratação.",
    },
  ],
};

export const finalCta = {
  title: "Cada mês que passa é mais salário atrasado, mais FGTS não depositado",
  text: "Você não precisa continuar refém de uma situação irregular. Envie sua situação agora e entenda, sem compromisso, se a rescisão indireta é o caminho para o seu caso.",
  ctaLabel: "Iniciar minha análise sem compromisso",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz. Vim pelo site e quero iniciar a análise do meu caso de rescisão indireta."
  ),
  image: {
    src: "/images/hero-rescisao.jpg",
    alt: "Trabalhador exausto sentado em ambiente de trabalho ao final do expediente",
  },
};

export const footerContent = {
  lawyerLine: `${lawyers.luiz.name}, ${lawyers.luiz.oab}`,
  phoneDisplay: lawyers.luiz.phoneDisplay,
  whatsappHref: genericWhatsappHref,
};

export const seo = {
  title: "Rescisão Indireta | São Bernardo do Campo/SP",
  description:
    "Sofre atraso de salário, FGTS não pago ou assédio no trabalho? Peça rescisão indireta com o Dr. Luiz Mendes Corrêa e preserve seus direitos trabalhistas.",
  canonical: "https://hbmadvogados.com/rescisao-indireta",
  ogTitle: "Rescisão Indireta: saia do emprego sem perder seus direitos",
  ogDescription:
    "Sofre atraso de salário, assédio ou FGTS não pago? Fale com o Dr. Luiz Mendes Corrêa e entenda se a rescisão indireta preserva seus direitos trabalhistas.",
  ogImage: "https://hbmadvogados.com/images/hero-rescisao.jpg",
};
