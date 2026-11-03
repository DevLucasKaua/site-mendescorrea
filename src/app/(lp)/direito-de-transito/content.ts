import type { CaseItem } from "@/components/lp/sections/CasesList";
import type { FaqItem } from "@/components/lp/sections/Faq";
import type { Pillar } from "@/components/lp/sections/Pillars";
import type { ProcessStep } from "@/components/lp/sections/ProcessSteps";
import type { StatItem } from "@/components/lp/sections/Stats";
import { lawyers, socialProof, waLink } from "@/lib/site";

const whatsapp = lawyers.silsi.whatsapp;

export const genericWhatsappHref = waLink(
  whatsapp,
  "Olá, Dra. Silsi. Vim pelo site sobre direito de trânsito e gostaria de uma análise do meu caso."
);

export const headerLinks = [
  { label: "Como Atuamos", href: "#entenda" },
  { label: "Seu Caso", href: "#casos" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Advogada", href: "#advogada" },
  { label: "Perguntas Frequentes", href: "#faq" },
];

export const hero = {
  image: "/images/hero-transito.jpg",
  imageAlt: "Mãos de motorista no volante dirigindo na estrada",
  title:
    "Recebeu notificação de suspensão ou cassação da CNH? Defenda o seu direito de dirigir",
  subtitle:
    "Defesas e recursos perante o DETRAN/SP e ações judiciais, com a advogada que fundou o escritório em 1988 e é referência em direito administrativo de trânsito.",
  ctaLabel: "Falar com a Dra. Silsi agora",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dra. Silsi. Recebi uma notificação sobre a minha CNH e gostaria de entender como posso me defender."
  ),
};

export const editorialIntro = {
  id: "entenda",
  title: "Direito de trânsito: defesa técnica para quem depende de dirigir",
  text: "Quando o órgão de trânsito abre um processo de suspensão do direito de dirigir ou de cassação da habilitação, o condutor tem direito a se defender, primeiro na esfera administrativa e, quando necessário, na Justiça. Cada etapa tem prazo próprio, contado da notificação, e uma defesa bem fundamentada pode fazer a diferença entre manter e perder a CNH. O escritório atua nessa área desde a sua fundação, em 1988, na defesa de motoristas e também de despachantes, autoescolas (CFCs) e demais credenciados ao DETRAN/SP em processos sancionatórios.",
  ctaLabel: "Quero entender a situação da minha CNH",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dra. Silsi. Li sobre direito de trânsito no site e quero entender a situação da minha CNH."
  ),
  leftImage: {
    src: "/images/editorial-contrato.jpg",
    alt: "Documentos de processo administrativo de trânsito sobre a mesa",
  },
  rightImage: {
    src: "/images/editorial-justica.jpg",
    alt: "Estátua da justiça representando a defesa do direito de dirigir",
  },
};

export const proofStrip = {
  headline: "Referência em direito administrativo de trânsito desde 1988",
  items: [
    "30 anos de atuação",
    "260+ avaliações 5 estrelas no Google",
    "Atendimento 100% online",
  ],
  href: socialProof.googleReviewsUrl,
};

export const darkSplit = {
  title: "A carta chega pelo correio e, com ela, a preocupação de ficar sem dirigir",
  paragraphs: [
    "Para muita gente, a CNH é ferramenta de trabalho: é com ela que se chega ao emprego, se atende o cliente, se leva a família. Uma notificação de suspensão ou cassação ameaça tudo isso de uma vez.",
    "O problema é que os prazos de defesa são curtos e o processo é técnico. Quem deixa a notificação de lado, ou apresenta uma defesa genérica, pode perder a chance de discutir pontos, irregularidades na autuação e falhas no próprio processo.",
    "Uma análise cuidadosa logo no início mostra quais caminhos existem no seu caso, da defesa administrativa aos recursos e, se for preciso, à via judicial.",
  ],
  ctaLabel: "Quero analisar a minha notificação",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dra. Silsi. Recebi uma notificação do DETRAN e quero saber o que pode ser feito antes que o prazo termine."
  ),
  image: {
    src: "/images/editorial-caneta.jpg",
    alt: "Caneta sobre documento representando a defesa em processo de trânsito",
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
  title: "Frentes de atuação em direito de trânsito",
  intro:
    "Atuamos tanto na defesa de condutores quanto na de profissionais credenciados ao DETRAN/SP. Veja se alguma destas situações descreve o seu caso.",
  items: [
    {
      title: "Suspensão da CNH",
      description:
        "Defesa em processos de suspensão do direito de dirigir, seja por soma de pontos, seja por infração que prevê a suspensão por si só. Analisamos a pontuação, as autuações e a regularidade do processo.",
    },
    {
      title: "Cassação da CNH",
      description:
        "Atuação técnica em processos de cassação da habilitação, a penalidade mais grave do processo administrativo de trânsito, que obriga o condutor a esperar e refazer todo o processo de habilitação.",
    },
    {
      title: "Irregularidades de condutores",
      description:
        "Defesa de motoristas em processos instaurados por irregularidades na condução ou na habilitação, com análise individual das provas e dos fundamentos de cada autuação.",
    },
    {
      title: "Agentes credenciados ao DETRAN/SP",
      description:
        "Defesa de despachantes, CFCs e demais credenciados em processos sancionatórios que podem levar a advertência, suspensão ou descredenciamento, colocando em risco a atividade profissional.",
    },
    {
      title: "Recursos administrativos",
      description:
        "Elaboração de defesas e recursos perante o DETRAN/SP e as instâncias recursais de trânsito, dentro dos prazos de cada fase do processo.",
    },
    {
      title: "Ações judiciais",
      description:
        "Quando a via administrativa não resolve, medidas judiciais para discutir a penalidade e proteger o direito de dirigir, com estratégia definida a partir do histórico do processo.",
    },
  ],
  ctaLabel: "Meu caso é este, quero conversar",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dra. Silsi. Identifiquei a minha situação entre as frentes de direito de trânsito do site. Pode me orientar?"
  ),
};

export const stats: { items: StatItem[] } = {
  items: [
    { value: 30, suffix: "+", label: "anos de atuação em direito de trânsito" },
    { value: socialProof.lawsuits, suffix: "+", label: "processos conduzidos pelo escritório" },
    { value: socialProof.googleReviews, suffix: "+", label: "avaliações 5 estrelas no Google" },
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
  title: "Como funciona a defesa do seu direito de dirigir",
  intro:
    "Tudo começa com uma conversa pelo WhatsApp. Veja as etapas até a defesa do seu caso.",
  items: [
    {
      title: "Análise da notificação e do prontuário",
      description:
        "Você envia a notificação recebida e os dados da CNH pelo WhatsApp. Verificamos o tipo de processo, os prazos em curso e as autuações que deram origem a ele.",
    },
    {
      title: "Estratégia e defesa administrativa",
      description:
        "Definimos os argumentos mais adequados e elaboramos a defesa e os recursos perante o DETRAN/SP e as instâncias recursais, sempre dentro do prazo de cada fase.",
    },
    {
      title: "Via judicial, quando necessária",
      description:
        "Se a esfera administrativa não resolver, avaliamos com você a medida judicial cabível e acompanhamos cada etapa, com explicações em linguagem simples.",
    },
  ],
  ctaLabel: "Quero iniciar a análise do meu caso",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dra. Silsi. Quero entender como funciona a defesa no processo da minha CNH e iniciar a análise do meu caso."
  ),
};

export const lawyerProfile = {
  id: "advogada",
  title: "Quem vai cuidar do seu caso",
  name: lawyers.silsi.name,
  credentials: `${lawyers.silsi.oab} | Direito de Trânsito`,
  paragraphs: [
    "Sócia-fundadora do escritório, inscrita na OAB/SP sob o nº 96.122. Iniciou a prática da advocacia em março de 1988, em São Bernardo do Campo/SP, com foco no direito administrativo de trânsito.",
    "Ao longo de mais de três décadas, tornou o escritório referência regional em uma área do direito ainda pouco conhecida pelos advogados, na defesa de condutores e de profissionais credenciados ao DETRAN/SP.",
  ],
  // Provisório: o cliente vai enviar as fotos novas dos sócios
  photo: {
    src: "/images/site-escritorio.jpg",
    alt: "Escritório da HBM Advogados em São Bernardo do Campo",
  },
  ctaLabel: "Falar com a Dra. Silsi no WhatsApp",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dra. Silsi. Quero conversar diretamente com a senhora sobre o processo da minha CNH."
  ),
};

export const pillars: { title: string; items: Pillar[]; ctaLabel: string; ctaHref: string } = {
  title: "Por que contar com a HBM Advogados",
  items: [
    {
      title: "Experiência",
      description:
        "A área de trânsito deu origem ao escritório, em 1988. São mais de 30 anos acompanhando a evolução das regras e dos processos do DETRAN/SP.",
    },
    {
      title: "Atenção aos prazos",
      description:
        "Processos de trânsito têm prazos curtos. Analisamos o seu caso logo no primeiro contato para que nenhuma fase de defesa seja perdida.",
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
    "Olá, Dra. Silsi. Quero iniciar a análise do meu caso de trânsito com atenção e transparência."
  ),
};

export const faq: { id: string; title: string; items: FaqItem[] } = {
  id: "faq",
  title: "Perguntas frequentes sobre direito de trânsito",
  items: [
    {
      question: "Recebi uma notificação de suspensão da CNH. O que devo fazer?",
      answer:
        "Não deixe a notificação de lado: ela informa o prazo para apresentar defesa, e perder esse prazo reduz as possibilidades de discutir o processo. O ideal é buscar orientação assim que receber o documento, para que a defesa seja preparada com calma e fundamento.",
    },
    {
      question: "Qual a diferença entre suspensão e cassação da CNH?",
      answer:
        "Na suspensão, o condutor fica impedido de dirigir por um período determinado e, ao final, volta a dirigir depois de cumprir as exigências legais, como o curso de reciclagem. Na cassação, a habilitação é cancelada, e o condutor precisa aguardar o prazo legal e refazer o processo de habilitação.",
    },
    {
      question: "Posso continuar dirigindo enquanto o processo está em andamento?",
      answer:
        "Em regra, a penalidade só é aplicada depois de encerradas as fases de defesa e recurso na esfera administrativa. Por isso é importante acompanhar o processo de perto e apresentar cada defesa no prazo, para não ser surpreendido pela aplicação da penalidade.",
    },
    {
      question: "Vocês atendem despachantes e autoescolas?",
      answer:
        "Sim. Defendemos despachantes, CFCs e demais credenciados ao DETRAN/SP em processos sancionatórios, que podem resultar em advertência, suspensão ou descredenciamento e afetar diretamente a atividade profissional.",
    },
    {
      question: "Existe garantia de que vou manter a minha CNH?",
      answer:
        "Não. Nenhum advogado pode garantir resultado. O que fazemos é analisar o seu caso com cuidado, identificar os argumentos possíveis e conduzir a defesa da forma mais técnica e completa, dentro dos prazos de cada fase.",
    },
    {
      question: "O atendimento é online e como funcionam os honorários?",
      answer:
        "Sim, o atendimento pode ser feito 100% online, do primeiro contato ao acompanhamento do processo. A primeira conversa é pelo WhatsApp, sem compromisso, e os honorários são apresentados com clareza antes de qualquer contratação.",
    },
  ],
};

export const finalCta = {
  title: "Os prazos de defesa correm a partir da notificação",
  text: "Não espere a penalidade ser aplicada para agir. Envie a sua notificação agora e entenda, sem compromisso, quais caminhos existem para defender o seu direito de dirigir.",
  ctaLabel: "Iniciar minha análise sem compromisso",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dra. Silsi. Vim pelo site e quero iniciar a análise do meu caso de trânsito."
  ),
  image: {
    src: "/images/hero-transito.jpg",
    alt: "Mãos de motorista no volante dirigindo na estrada",
  },
};

export const footerContent = {
  lawyerLine: `${lawyers.silsi.name}, ${lawyers.silsi.oab}`,
  phoneDisplay: lawyers.silsi.phoneDisplay,
  whatsappHref: genericWhatsappHref,
};

export const seo = {
  title: "Advogada de Trânsito | Suspensão e Cassação da CNH | São Bernardo do Campo/SP",
  description:
    "Recebeu notificação de suspensão ou cassação da CNH? Defesas e recursos no DETRAN/SP e ações judiciais com a Dra. Silsi Mendes, referência em direito de trânsito desde 1988.",
  canonical: "https://hbmadvogados.com/direito-de-transito",
  ogTitle: "Direito de Trânsito: defenda o seu direito de dirigir",
  ogDescription:
    "Suspensão ou cassação da CNH, recursos no DETRAN/SP e defesa de credenciados. Fale com a Dra. Silsi Mendes, referência em direito de trânsito desde 1988.",
  ogImage: "https://hbmadvogados.com/images/hero-transito.jpg",
};
