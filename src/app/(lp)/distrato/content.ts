import type { CaseItem } from "@/components/lp/sections/CasesList";
import type { FaqItem } from "@/components/lp/sections/Faq";
import type { Pillar } from "@/components/lp/sections/Pillars";
import type { ProcessStep } from "@/components/lp/sections/ProcessSteps";
import type { StatItem } from "@/components/lp/sections/Stats";
import { lawyers, socialProof, waLink } from "@/lib/site";

const whatsapp = lawyers.tiago.whatsapp;

export const genericWhatsappHref = waLink(
  whatsapp,
  "Olá, Dr. Tiago. Vim pelo site sobre distrato imobiliário e quero saber quanto posso recuperar do que já paguei."
);

export const headerLinks = [
  { label: "O Distrato", href: "#entenda" },
  { label: "Seu Caso", href: "#casos" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Advogado", href: "#advogado" },
  { label: "Perguntas Frequentes", href: "#faq" },
];

export const hero = {
  image: "/images/hero-distrato.jpg",
  imageAlt: "Condomínio residencial moderno iluminado ao entardecer",
  title:
    "Desistiu da compra do imóvel? Recupere entre 75% e 100% do valor pago",
  subtitle:
    "Distrato de apartamento na planta, lote ou multipropriedade, com atendimento em todo o Brasil",
  ctaLabel: "Falar com o Dr. Tiago agora",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Desisti da compra de um imóvel e quero saber quanto posso recuperar do que já paguei. Pode me ajudar?"
  ),
};

export const editorialIntro = {
  id: "entenda",
  title:
    "Distrato imobiliário: o direito de desistir e reaver o que você pagou",
  text: "Distrato é o cancelamento do contrato de compra de um imóvel, com devolução dos valores pagos. Ele existe para quem comprou apartamento na planta, lote em loteamento ou cota de multipropriedade e não quer, ou não pode, seguir com a compra, seja por atraso de obra, mudança de condição financeira ou simples desistência. A lei garante esse direito, independentemente do motivo que levou à desistência.",
  ctaLabel: "Enviar meu contrato para análise",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Comprei um imóvel na planta, lote ou multipropriedade e quero entender meus direitos de distrato. Pode analisar meu contrato?"
  ),
  leftImage: {
    src: "/images/editorial-contrato.jpg",
    alt: "Contrato de compra e venda de imóvel sobre a mesa",
  },
  rightImage: {
    src: "/images/editorial-chaves.jpg",
    alt: "Chaves de um imóvel novo sobre documentos",
  },
};

export const proofStrip = {
  headline: "Um escritório reconhecido por quem já recuperou seus valores",
  items: [
    "30 anos de atuação",
    "260+ avaliações 5 estrelas no Google",
    "Atendimento em todo o Brasil",
  ],
  href: socialProof.googleReviewsUrl,
};

export const darkSplit = {
  title:
    "A obra atrasa, a parcela pesa no bolso e a construtora empurra um distrato injusto",
  paragraphs: [
    "Você comprou um imóvel para morar ou investir e a realidade virou outra: obra que não avança, parcela que não cabe mais no orçamento, ou uma multipropriedade que só gera taxa de manutenção sem uso.",
    "Quando o comprador procura a construtora ou o loteador para cancelar, o que costuma vir de volta é uma proposta de distrato abusiva: retenção altíssima do valor pago, prazo longo para devolução ou crédito em vez de dinheiro na conta.",
    "Existe um caminho mais justo. Na maioria dos casos, é possível resolver de forma extrajudicial, direto com a construtora, evitando anos de espera e taxas de retenção fora do limite legal. Quando não há acordo, o caminho judicial permite buscar o mesmo direito com respaldo dos tribunais.",
  ],
  ctaLabel: "Quero uma saída rápida para o meu caso",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. A construtora me ofereceu um distrato que considero injusto. Quero saber se tenho direito a receber mais."
  ),
  image: {
    src: "/images/editorial-caneta.jpg",
    alt: "Mão assinando documento com caneta sobre contrato",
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
  title: "Seu caso pode estar aqui",
  intro:
    "O distrato cabe em diferentes situações. Veja qual delas mais se parece com a sua.",
  items: [
    {
      title: "Atraso na obra",
      description:
        "O imóvel não foi entregue no prazo prometido, nem no período de tolerância. Você tem direito a rescindir o contrato e buscar a devolução dos valores pagos, além de eventual indenização pelo atraso.",
    },
    {
      title: "Contrato descumprido",
      description:
        "A construtora ou o loteador não cumpriu o que foi prometido: metragem diferente, área de lazer que nunca saiu do papel, ou mudanças no projeto sem sua autorização. Isso também autoriza o cancelamento.",
    },
    {
      title: "Perda de condições financeiras",
      description:
        "Perdeu o emprego, teve renda reduzida ou simplesmente as parcelas ficaram pesadas demais. A lei entende que o comprador pode desistir da compra mesmo sem culpa da construtora, e ainda assim recuperar parte relevante do que já pagou.",
    },
    {
      title: "Desistência pessoal",
      description:
        "Mudou de ideia, encontrou um imóvel melhor ou simplesmente não quer mais seguir com a compra. O direito de desistir existe independentemente do motivo, e a construtora não pode reter a totalidade dos valores pagos.",
    },
  ],
  ctaLabel: "Meu caso é este, quero conversar",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Vi os casos de distrato no site e o meu se encaixa em um deles. Pode me orientar?"
  ),
};

export const stats: { items: StatItem[] } = {
  items: [
    { value: 30, suffix: "+", label: "anos de escritório" },
    { value: 260, suffix: "+", label: "avaliações 5 estrelas no Google" },
    { value: 2000, suffix: "+", label: "processos conduzidos" },
    { value: 15, suffix: "+", label: "anos de atuação do Dr. Tiago" },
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
  title: "Como funciona o processo de distrato",
  intro:
    "Existem dois caminhos possíveis. O extrajudicial, feito por acordo direto com a construtora, costuma ser o mais rápido. Quando não há acordo, o caminho judicial permite buscar o mesmo direito, com o respaldo da Justiça.",
  items: [
    {
      title: "Análise do contrato",
      description:
        "Você envia o contrato e o histórico de pagamentos. Avaliamos o caso e explicamos, em linguagem simples, quais valores é possível buscar e qual caminho faz mais sentido.",
    },
    {
      title: "Negociação com a construtora",
      description:
        "Buscamos primeiro o acordo extrajudicial, formalizando o distrato com a devolução justa dos valores pagos. Esse caminho costuma ser mais rápido e evita anos de espera.",
    },
    {
      title: "Representação judicial",
      description:
        "Se a construtora não aceitar um acordo justo, ingressamos com a ação judicial cabível, acompanhando o processo do início ao fim e mantendo você informado a cada etapa.",
    },
  ],
  ctaLabel: "Entender qual caminho serve para mim",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Quero entender se o meu distrato pode ser resolvido sem processo judicial."
  ),
};

export const lawyerProfile = {
  id: "advogado",
  title: "Quem vai cuidar do seu caso",
  name: lawyers.tiago.name,
  credentials: `${lawyers.tiago.oab} | Direito Imobiliário`,
  paragraphs: lawyers.tiago.bio,
  photo: {
    src: lawyers.tiago.photo,
    alt: "Dr. Tiago José Mendes Corrêa, advogado especialista em direito imobiliário",
  },
  ctaLabel: "Falar com o Dr. Tiago no WhatsApp",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Quero conversar diretamente com o senhor sobre a desistência da compra do meu imóvel."
  ),
};

export const pillars: { title: string; items: Pillar[]; ctaLabel: string; ctaHref: string } = {
  title: "Por que contar com a HBM Advogados",
  items: [
    {
      title: "Experiência",
      description:
        "30 anos de escritório e 15 anos de atuação do Dr. Tiago em direito imobiliário, com mais de 2.000 processos conduzidos em todo o Brasil.",
    },
    {
      title: "Agilidade",
      description:
        "Análise inicial do seu caso pelo WhatsApp e priorização da via extrajudicial, o caminho que costuma resolver o distrato em menos tempo.",
    },
    {
      title: "Transparência",
      description:
        "Você entende cada etapa do processo, sem juridiquês, e sabe exatamente o que esperar em relação a prazos e valores.",
    },
  ],
  ctaLabel: "Quero ser atendido com esse cuidado",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Quero iniciar a análise do meu caso de distrato."
  ),
};

export const faq: { id: string; title: string; items: FaqItem[] } = {
  id: "faq",
  title: "Perguntas frequentes sobre distrato imobiliário",
  items: [
    {
      question: "Quanto eu posso recuperar do que já paguei?",
      answer:
        "A lei limita o quanto a construtora pode reter em caso de distrato. Na maioria dos casos, é possível buscar entre 75% e 100% do valor pago, atualizado, dependendo do contrato e das circunstâncias. Não há garantia de valor fixo, cada caso é avaliado individualmente.",
    },
    {
      question: "Quanto tempo demora o processo de distrato?",
      answer:
        "Quando é possível resolver por acordo extrajudicial direto com a construtora, o prazo costuma ser bem mais curto do que um processo judicial. Quando não há acordo, o caminho judicial é necessário e o prazo varia conforme a Justiça de cada estado.",
    },
    {
      question:
        "Comprei uma cota de multipropriedade, também tenho direito a distrato?",
      answer:
        "Sim. Multipropriedade segue regras específicas, mas o direito de desistir da compra e buscar a devolução de parte dos valores pagos também se aplica a esse tipo de contrato.",
    },
    {
      question:
        "Comprei um lote em loteamento, o distrato funciona da mesma forma?",
      answer:
        "O distrato de loteamento segue lógica parecida com o de apartamento na planta, com algumas regras próprias da Lei do Parcelamento do Solo. Analisamos seu contrato de loteamento para indicar o caminho mais adequado ao seu caso.",
    },
    {
      question:
        "Quanto custa contratar o escritório e como funcionam os honorários?",
      answer:
        "A primeira análise do seu caso é feita pelo WhatsApp, sem compromisso. Os honorários são apresentados de forma clara antes de qualquer contratação, sem cobranças escondidas.",
    },
    {
      question:
        "Moro longe de São Bernardo do Campo, é possível ser atendido?",
      answer:
        "Sim. O atendimento é 100% online, do primeiro contato até o acompanhamento do processo, e a atuação do escritório cobre todo o território nacional.",
    },
  ],
};

export const finalCta = {
  title: "Quanto antes você agir, mais rápido pode resolver",
  text: "Cada mês parado é mais parcela pesando no orçamento ou mais taxa de manutenção sem uso. Envie seu contrato agora e descubra, sem compromisso, o que é possível buscar no seu caso.",
  ctaLabel: "Iniciar minha análise sem compromisso",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Vim pelo site e quero iniciar a análise do meu caso de distrato imobiliário."
  ),
  image: {
    src: "/images/hero-distrato.jpg",
    alt: "Condomínio residencial moderno iluminado ao entardecer",
  },
};

export const footerContent = {
  lawyerLine: `${lawyers.tiago.name}, ${lawyers.tiago.oab}`,
  phoneDisplay: lawyers.tiago.phoneDisplay,
  whatsappHref: genericWhatsappHref,
};

export const seo = {
  title: "Distrato Imobiliário | São Bernardo do Campo/SP",
  description:
    "Comprou imóvel na planta, lote ou multipropriedade e desistiu? Recupere entre 75% e 100% do valor pago com o Dr. Tiago Corrêa, em todo o Brasil.",
  canonical: "https://hbmadvogados.com/distrato",
  ogTitle: "Distrato Imobiliário: recupere o que você pagou",
  ogDescription:
    "Desistiu da compra de apartamento na planta, lote ou multipropriedade? Fale com o Dr. Tiago Corrêa e entenda quanto é possível recuperar.",
  ogImage: "https://hbmadvogados.com/images/hero-distrato.jpg",
};
