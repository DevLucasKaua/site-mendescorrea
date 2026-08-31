import React from "react";
import type { CaseItem } from "@/components/lp/sections/CasesList";
import type { FaqItem } from "@/components/lp/sections/Faq";
import type { Pillar } from "@/components/lp/sections/Pillars";
import type { ProcessStep } from "@/components/lp/sections/ProcessSteps";
import type { StatItem } from "@/components/lp/sections/Stats";
import { lawyers, socialProof, waLink } from "@/lib/site";

const whatsapp = lawyers.tiago.whatsapp;

export const genericWhatsappHref = waLink(
  whatsapp,
  "Olá, Dr. Tiago. Vim pelo site sobre atraso de obra e quero saber o que posso fazer no meu caso."
);

export const headerLinks = [
  { label: "O Atraso", href: "#entenda" },
  { label: "Suas Opções", href: "#opcoes" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Advogado", href: "#advogado" },
  { label: "Perguntas Frequentes", href: "#faq" },
];

export const hero = {
  image: "/images/hero-atraso-obra.jpg",
  imageAlt: "Prédio residencial em construção com andaimes, obra atrasada ao entardecer",
  title: React.createElement(
    React.Fragment,
    null,
    "Obra atrasada?",
    React.createElement("br", { className: "sm:hidden" }),
    " Receba tudo de volta com multa, ou fique com o imóvel e seja indenizado"
  ),
  subtitle:
    "Para quem comprou apartamento na planta ou lote e a obra não foi entregue no prazo, com atendimento 100% online em todo o Brasil",
  ctaLabel: "Falar com o Dr. Tiago agora",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Minha obra atrasou e quero saber se tenho direito a receber tudo de volta ou ser indenizado. Pode me ajudar?"
  ),
};

export const editorialIntro = {
  id: "entenda",
  title:
    "Atraso de obra: o que a lei garante ao comprador quando a entrega não acontece",
  text: "Todo contrato de compra de imóvel na planta prevê um prazo de entrega, além de um período de tolerância de até 180 dias, aceito pela jurisprudência como margem razoável de atraso. Passado esse prazo sem a entrega das chaves, a responsabilidade passa a ser da construtora, e nascem direitos automáticos para quem comprou: a possibilidade de rescindir o contrato com devolução integral dos valores pagos e multa pelo atraso, ou de manter o imóvel e pedir indenização por lucros cessantes, juros de obra cobrados indevidamente e danos morais. Esses direitos existem independentemente do que a construtora alegar sobre o motivo da demora.",
  ctaLabel: "Enviar meu contrato para análise",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Comprei um imóvel na planta e a obra atrasou. Quero entender meus direitos, pode analisar meu contrato?"
  ),
  leftImage: {
    src: "/images/editorial-contrato.jpg",
    alt: "Contrato de compra de imóvel na planta sobre a mesa",
  },
  rightImage: {
    src: "/images/editorial-reuniao.jpg",
    alt: "Reunião entre advogado e cliente para análise de caso de atraso de obra",
  },
};

export const proofStrip = {
  headline: "Um escritório reconhecido por quem já foi indenizado pelo atraso",
  items: [
    "30 anos de atuação",
    "260+ avaliações 5 estrelas no Google",
    "Atendimento em todo o Brasil",
  ],
  href: socialProof.googleReviewsUrl,
};

export const darkSplit = {
  title:
    "A obra parada, o aluguel pesando e a construtora só prometendo uma nova data",
  paragraphs: [
    "Você paga o aluguel de onde mora e a parcela do imóvel que ainda não recebeu. A data de entrega passou, a tolerância de 180 dias também, e a obra segue no mesmo lugar.",
    "A construtora liga, promete uma nova previsão, cobra os juros de obra como se nada tivesse acontecido, e não oferece nenhuma compensação pelo tempo perdido. Casamento, mudança ou a renda do aluguel que você contava ficam travados.",
    "A lei está do lado de quem cumpriu sua parte do contrato. Existe o caminho extrajudicial, mais rápido, para negociar diretamente com a construtora, e o caminho judicial, com jurisprudência consolidada, quando não há acordo justo.",
  ],
  ctaLabel: "Quero uma saída para o meu caso",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Estou pagando aluguel e parcela ao mesmo tempo porque minha obra atrasou. Quero saber o que posso fazer."
  ),
  image: {
    src: "/images/editorial-caneta.jpg",
    alt: "Mão assinando notificação extrajudicial contra construtora por atraso de obra",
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
  id: "opcoes",
  title: "Duas saídas, você escolhe qual faz sentido para você",
  intro:
    "O atraso de obra abre dois caminhos possíveis. Veja qual deles se encaixa no seu momento.",
  items: [
    {
      title: "Rescindir e receber tudo de volta",
      description:
        "Se você não quer mais seguir com a compra, pode rescindir o contrato e receber de volta a integralidade dos valores pagos, corrigidos, além de multa pelo atraso da construtora. A responsabilidade pela demora é dela, não sua.",
    },
    {
      title: "Manter o imóvel e ser indenizado",
      description:
        "Se você ainda quer o imóvel, não precisa abrir mão dele para ser compensado pelo atraso. É possível seguir com o contrato e, ao mesmo tempo, cobrar indenização pelo tempo que a construtora não cumpriu.",
    },
    {
      title: "Lucros cessantes e aluguéis",
      description:
        "Quem pagou aluguel enquanto esperava a obra, ou deixou de receber renda de locação do imóvel comprado, pode pedir o ressarcimento desse valor pelo período de atraso, mesmo sem apresentar recibos de todo mês.",
    },
    {
      title: "Juros de obra e danos morais",
      description:
        "Juros cobrados durante a obra parada podem ser questionados e devolvidos. Além disso, a frustração de planos como casamento ou mudança pode configurar dano moral, dependendo das circunstâncias do caso.",
    },
  ],
  ctaLabel: "Quero entender qual opção é a minha",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Vi as opções para quem tem obra atrasada e quero entender qual se aplica ao meu caso."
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
  title: "Como funciona o processo para quem tem obra atrasada",
  intro:
    "Existem dois caminhos possíveis. O extrajudicial, direto com a construtora, costuma ser mais rápido. Quando não há acordo, o caminho judicial permite buscar o mesmo direito, com respaldo da Justiça.",
  items: [
    {
      title: "Análise do contrato e do atraso",
      description:
        "Você envia o contrato, a data de entrega prometida e o histórico de pagamentos. Avaliamos o atraso e explicamos, em linguagem simples, quais direitos você tem e qual caminho faz mais sentido.",
    },
    {
      title: "Notificação e negociação extrajudicial",
      description:
        "Notificamos a construtora formalmente e buscamos, primeiro, um acordo direto: rescisão com devolução integral e multa, ou indenização, sem a demora de um processo judicial.",
    },
    {
      title: "Ação judicial, quando necessário",
      description:
        "Se a construtora não aceitar um acordo justo, ingressamos com a ação cabível, acompanhando o processo do início ao fim e mantendo você informado a cada etapa.",
    },
  ],
  ctaLabel: "Entender qual caminho serve para mim",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Quero entender se meu caso de atraso de obra pode ser resolvido sem processo judicial."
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
    "Olá, Dr. Tiago. Quero conversar diretamente com o senhor sobre o atraso na entrega do meu imóvel."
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
        "Análise inicial do seu caso pelo WhatsApp e priorização da via extrajudicial, o caminho que costuma resolver o atraso de obra em menos tempo.",
    },
    {
      title: "Transparência",
      description:
        "Você entende cada etapa do processo, sem juridiquês, e sabe exatamente quais direitos pode buscar diante do atraso.",
    },
  ],
  ctaLabel: "Quero ser atendido com esse cuidado",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Quero iniciar a análise do meu caso de atraso de obra."
  ),
};

export const faq: { id: string; title: string; items: FaqItem[] } = {
  id: "faq",
  title: "Perguntas frequentes sobre atraso de obra",
  items: [
    {
      question:
        "A construtora disse que os 180 dias de tolerância são normais, isso é verdade?",
      answer:
        "Sim, a maioria dos contratos prevê até 180 dias de tolerância, aceitos pela jurisprudência como prazo razoável. Mas depois desse período, a responsabilidade pelo atraso passa a ser da construtora, e nascem direitos automáticos para o comprador, como rescisão com devolução integral ou indenização.",
    },
    {
      question: "O que dá para pedir quando a obra atrasa?",
      answer:
        "Depende do que você quer. Se prefere sair do negócio, pode pedir a rescisão do contrato com devolução integral dos valores pagos e multa pelo atraso. Se quer manter o imóvel, pode pedir indenização por lucros cessantes, juros de obra e danos morais.",
    },
    {
      question:
        "Recebo lucros cessantes ou aluguéis mesmo sem estar alugando outro imóvel?",
      answer:
        "Sim. A jurisprudência reconhece que o comprador deixou de usufruir do imóvel ou de obter renda com ele durante o atraso, independentemente de comprovar recibos de aluguel todo mês. O valor costuma ser calculado com base em percentual do contrato.",
    },
    {
      question: "O que são juros de obra e dá para recuperar esse valor?",
      answer:
        "Juros de obra são cobrados pela construtora enquanto o imóvel está em construção, antes da entrega das chaves. Quando a obra atrasa por culpa da construtora, esses juros podem ser questionados e, em muitos casos, devolvidos ao comprador.",
    },
    {
      question: "Posso manter o imóvel e mesmo assim ser indenizado?",
      answer:
        "Sim. Rescindir o contrato não é a única saída. Se você ainda quer o imóvel, pode seguir com a compra e, paralelamente, cobrar indenização pelo período em que a construtora não cumpriu o prazo de entrega.",
    },
    {
      question: "Moro longe de São Bernardo do Campo, é possível ser atendido?",
      answer:
        "Sim. O atendimento é 100% online, do primeiro contato até o acompanhamento do processo, e a atuação do escritório cobre todo o território nacional.",
    },
  ],
};

export const finalCta = {
  title: "Cada mês de obra parada é mais aluguel pago e mais indenização acumulada",
  text: "Cada mês de atraso soma mais aluguel pago fora do orçado e mais indenização a favor do comprador. Mas esperar também significa continuar refém de uma promessa sem data certa. Envie seu contrato agora e descubra, sem compromisso, qual caminho faz sentido para o seu caso.",
  ctaLabel: "Iniciar minha análise sem compromisso",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Tiago. Vim pelo site e quero iniciar a análise do meu caso de atraso de obra."
  ),
  image: {
    src: "/images/hero-atraso-obra.jpg",
    alt: "Prédio residencial em construção com andaimes, obra atrasada ao entardecer",
  },
};

export const footerContent = {
  lawyerLine: `${lawyers.tiago.name}, ${lawyers.tiago.oab}`,
  phoneDisplay: lawyers.tiago.phoneDisplay,
  whatsappHref: genericWhatsappHref,
};

export const seo = {
  title: "Atraso de Obra | São Bernardo do Campo/SP",
  description:
    "Obra atrasada? Receba tudo de volta com multa, ou fique com o imóvel e seja indenizado. Fale com o Dr. Tiago Corrêa, atendimento em todo o Brasil.",
  canonical: "https://hbmadvogados.com/atraso-de-obra",
  ogTitle: "Atraso de Obra: receba tudo de volta ou seja indenizado",
  ogDescription:
    "Obra atrasada na planta? Entenda como rescindir com devolução integral e multa, ou manter o imóvel e ser indenizado. Fale com o Dr. Tiago Corrêa.",
  ogImage: "https://hbmadvogados.com/images/hero-atraso-obra.jpg",
};
