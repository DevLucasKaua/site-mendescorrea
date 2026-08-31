import type { CaseItem } from "@/components/lp/sections/CasesList";
import type { FaqItem } from "@/components/lp/sections/Faq";
import type { Pillar } from "@/components/lp/sections/Pillars";
import type { ProcessStep } from "@/components/lp/sections/ProcessSteps";
import type { StatItem } from "@/components/lp/sections/Stats";
import { lawyers, socialProof, waLink } from "@/lib/site";

const whatsapp = lawyers.tiago.whatsapp;

export const genericWhatsappHref = waLink(
  whatsapp,
  "Olá, Dr. Tiago. Vim pelo site sobre distrato de loteamento e quero saber quanto posso recuperar do que já paguei pelo meu lote."
);

export const headerLinks = [
  { label: "O Distrato", href: "#entenda" },
  { label: "Seu Caso", href: "#casos" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Advogado", href: "#advogado" },
  { label: "Perguntas Frequentes", href: "#faq" },
];

export const hero = {
  image: "/images/hero-loteamento.jpg",
  imageAlt:
    "Vista aérea de loteamento com terrenos demarcados e ruas em fase de implantação",
  title:
    "Quer desistir da compra do lote? Recupere entre 75% e 100% do valor pago",
  subtitle: "Distrato de loteamento, com atendimento em todo o Brasil",
  ctaLabel: "Analisar meu contrato de lote agora",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Comprei um lote em um loteamento e quero desistir da compra. Quero saber quanto posso recuperar do que já paguei."
  ),
};

export const editorialIntro = {
  id: "entenda",
  title: "Distrato de loteamento: o direito de desistir da compra do lote",
  text: "Distrato de loteamento é o cancelamento do contrato de compra de um lote, com a devolução de parte ou da totalidade dos valores pagos à loteadora. O direito existe para quem comprou um terreno parcelado e não pode, ou não quer, continuar pagando as prestações, seja pela infraestrutura prometida no plantão de vendas que nunca saiu do papel, pelo atraso nas obras ou por simples mudança de planos. A Lei do Parcelamento do Solo (Lei 6.766/79) e o Código de Defesa do Consumidor garantem esse direito independentemente do motivo, mesmo com parcelas em atraso ou o lote já quitado.",
  ctaLabel: "Enviar meu contrato de lote para análise",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Comprei um lote em loteamento e quero entender meus direitos de distrato. Pode analisar meu contrato?"
  ),
  leftImage: {
    src: "/images/editorial-contrato.jpg",
    alt: "Contrato de compra e venda de lote sobre a mesa, pronto para análise",
  },
  rightImage: {
    src: "/images/editorial-chaves.jpg",
    alt: "Chaves de um terreno sobre a planta do loteamento",
  },
};

export const proofStrip = {
  headline:
    "Um escritório reconhecido por quem já recuperou os valores pagos pelo lote",
  items: [
    "30 anos de atuação",
    "260+ avaliações 5 estrelas no Google",
    "Atuação nacional em loteamentos",
  ],
  href: socialProof.googleReviewsUrl,
};

export const darkSplit = {
  title: "A parcela do lote pesa no bolso e o loteamento continua parado",
  paragraphs: [
    "Você comprou o lote pensando na casa própria ou em um investimento seguro. Mas a parcela ficou pesada demais, ou o loteamento nunca recebeu o asfalto, a água e a luz prometidos no plantão de vendas.",
    "Quando o comprador procura a loteadora para cancelar o contrato, o que aparece pela frente costuma ser uma cláusula de perda total das parcelas pagas, ou uma proposta de acordo que devolve muito pouco do que já foi investido no lote.",
    "Existe um caminho mais justo. Na maioria dos casos, é possível resolver o distrato de loteamento direto com a loteadora, por acordo extrajudicial, sem anos de espera. Quando não há acordo, a ação judicial permite buscar o mesmo direito, com respaldo da legislação que protege o comprador de lote.",
  ],
  ctaLabel: "Quero uma saída rápida para o meu lote",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. A loteadora quer reter quase tudo que já paguei pelo lote. Quero saber se tenho direito a receber mais."
  ),
  image: {
    src: "/images/editorial-caneta.jpg",
    alt: "Mão assinando contrato de distrato de loteamento com caneta",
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
  title: "Seu caso com o lote pode estar aqui",
  intro:
    "O distrato de loteamento cabe em diferentes situações. Veja qual delas mais se parece com a sua.",
  items: [
    {
      title: "Não consegue mais pagar as parcelas",
      description:
        "Perdeu renda, o valor da parcela subiu ou o orçamento simplesmente não fecha mais. A lei permite desistir da compra do lote mesmo sem culpa da loteadora, e ainda buscar a devolução de parte relevante do que já foi pago.",
    },
    {
      title: "Loteamento sem a infraestrutura prometida",
      description:
        "Rua sem asfalto, sem rede de água, luz ou esgoto: a infraestrutura anunciada no plantão de vendas nunca foi entregue. Esse descumprimento autoriza o comprador a rescindir o contrato do lote.",
    },
    {
      title: "Atraso nas obras do loteamento",
      description:
        "As obras de implantação do loteamento atrasaram e o terreno segue sem condições de uso ou de registro. Você tem direito a cancelar a compra e cobrar a devolução dos valores pagos.",
    },
    {
      title: "Desistência do investimento",
      description:
        "Mudou de planos, encontrou outro terreno ou simplesmente não quer mais seguir com a compra do lote. O direito de desistir existe independentemente do motivo, e a loteadora não pode reter a totalidade do que você já pagou.",
    },
  ],
  ctaLabel: "Meu caso é este, quero conversar sobre o lote",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Vi os casos de distrato de loteamento no site e o meu se encaixa em um deles. Pode me orientar?"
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
  title: "Como funciona o distrato do seu lote",
  intro:
    "Existem dois caminhos possíveis. O extrajudicial, feito por acordo direto com a loteadora, costuma ser o mais rápido. Quando não há acordo, o caminho judicial permite buscar o mesmo direito, com respaldo da Justiça.",
  items: [
    {
      title: "Análise do contrato e dos comprovantes",
      description:
        "Você envia o contrato do lote e o histórico de pagamentos das parcelas. Avaliamos o caso e explicamos, em linguagem simples, quais valores é possível buscar e qual caminho faz mais sentido.",
    },
    {
      title: "Negociação extrajudicial com a loteadora",
      description:
        "Buscamos primeiro o acordo direto com a loteadora, formalizando o distrato com a devolução justa dos valores pagos pelo lote. Esse caminho costuma ser mais rápido e evita anos de espera.",
    },
    {
      title: "Ação judicial, se necessário",
      description:
        "Se a loteadora não aceitar um acordo justo, ingressamos com a ação judicial cabível, acompanhando o processo do início ao fim e mantendo você informado a cada etapa.",
    },
  ],
  ctaLabel: "Entender qual caminho serve para o meu lote",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Quero entender se o distrato do meu lote pode ser resolvido sem processo judicial."
  ),
};

export const lawyerProfile = {
  id: "advogado",
  title: "Quem vai cuidar do distrato do seu lote",
  name: lawyers.tiago.name,
  credentials: `${lawyers.tiago.oab} | Direito Imobiliário`,
  paragraphs: lawyers.tiago.bio,
  photo: {
    src: lawyers.tiago.photo,
    alt: "Dr. Tiago José Mendes Corrêa, advogado especialista em direito imobiliário",
  },
  ctaLabel: "Falar com o Dr. Tiago sobre meu lote",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Quero conversar diretamente com o senhor sobre a desistência da compra do meu lote."
  ),
};

export const pillars: {
  title: string;
  items: Pillar[];
  ctaLabel: string;
  ctaHref: string;
} = {
  title: "Por que contar com a HBM Advogados no distrato do seu lote",
  items: [
    {
      title: "Experiência em loteamentos",
      description:
        "30 anos de escritório e 15 anos de atuação do Dr. Tiago em direito imobiliário, com mais de 2.000 processos conduzidos em todo o Brasil, incluindo casos de distrato de loteamento.",
    },
    {
      title: "Agilidade",
      description:
        "Análise inicial do seu contrato de lote pelo WhatsApp e priorização da via extrajudicial, o caminho que costuma resolver o distrato em menos tempo.",
    },
    {
      title: "Transparência",
      description:
        "Você entende cada etapa do processo, sem juridiquês, e sabe exatamente o que esperar em relação a prazos e valores do seu lote.",
    },
  ],
  ctaLabel: "Quero ser atendido com esse cuidado",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Quero iniciar a análise do meu caso de distrato de loteamento."
  ),
};

export const faq: { id: string; title: string; items: FaqItem[] } = {
  id: "faq",
  title: "Perguntas frequentes sobre distrato de loteamento",
  items: [
    {
      question: "Quanto posso recuperar do que já paguei pelo lote?",
      answer:
        "A lei limita o quanto a loteadora pode reter em caso de distrato. Na maioria dos casos, é possível buscar entre 75% e 100% do valor pago, atualizado, dependendo do contrato e das circunstâncias. Não há garantia de valor fixo, cada caso é avaliado individualmente.",
    },
    {
      question:
        "Estou com parcelas do lote atrasadas, ainda tenho direito ao distrato?",
      answer:
        "Sim. O atraso nas parcelas não elimina o direito de rescindir o contrato do lote. Ele pode influenciar o valor final a ser devolvido, mas não impede o pedido de distrato.",
    },
    {
      question: "Já quitei o lote, ainda posso pedir o distrato?",
      answer:
        "Depende do caso. Mesmo com o lote quitado, é possível pedir o cancelamento do contrato, por exemplo quando falta a infraestrutura prometida ou há atraso nas obras do loteamento. Uma análise do seu contrato mostra qual caminho é possível.",
    },
    {
      question: "Quanto tempo demora o processo de distrato de loteamento?",
      answer:
        "Quando é possível resolver por acordo extrajudicial direto com a loteadora, o prazo costuma ser bem mais curto do que um processo judicial. Quando não há acordo, o caminho judicial é necessário e o prazo varia conforme a Justiça de cada estado.",
    },
    {
      question:
        "Como funcionam os honorários para tratar do distrato do meu lote?",
      answer:
        "A análise inicial do seu contrato de lote é feita pelo WhatsApp, sem custo e sem compromisso. Antes de qualquer contratação, você recebe uma proposta de honorários clara, sem letras miúdas ou cobranças escondidas.",
    },
    {
      question:
        "Moro em outro estado, dá para resolver o distrato do meu lote sem ir até São Bernardo do Campo?",
      answer:
        "Sim. Todo o atendimento acontece online, do envio do contrato do lote ao acompanhamento das etapas do processo, e o escritório atua em loteamentos de todo o Brasil.",
    },
  ],
};

export const finalCta = {
  title:
    "Quanto antes você agir, menos parcelas você paga por um lote que não quer mais",
  text: "Cada mês parado é mais parcela pesando no orçamento ou mais correção sendo perdida. Envie o contrato do seu lote agora e descubra, sem compromisso, o que é possível buscar no seu caso.",
  ctaLabel: "Iniciar minha análise sem compromisso",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Vim pelo site e quero iniciar a análise do meu caso de distrato de loteamento."
  ),
  image: {
    src: "/images/hero-loteamento.jpg",
    alt: "Terrenos de loteamento vistos de cima, com ruas demarcadas ao entardecer",
  },
};

export const footerContent = {
  lawyerLine: `${lawyers.tiago.name}, ${lawyers.tiago.oab}`,
  phoneDisplay: lawyers.tiago.phoneDisplay,
  whatsappHref: genericWhatsappHref,
};

export const seo = {
  title: "Distrato de Loteamento | São Bernardo/SP",
  description:
    "Comprou lote em loteamento e quer desistir? Descubra como recuperar entre 75% e 100% do valor pago, com o Dr. Tiago Corrêa, atendimento em todo o Brasil.",
  canonical: "https://hbmadvogados.com/distrato-de-loteamento",
  ogTitle: "Desistiu da compra do lote? Recupere o que você pagou",
  ogDescription:
    "Comprou um lote e quer desistir da compra? Fale com o Dr. Tiago Corrêa e entenda quanto é possível recuperar do que já pagou pelo terreno.",
  ogImage: "https://hbmadvogados.com/images/hero-loteamento.jpg",
};
