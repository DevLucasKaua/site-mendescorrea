import type { CaseItem } from "@/components/lp/sections/CasesList";
import type { FaqItem } from "@/components/lp/sections/Faq";
import type { Pillar } from "@/components/lp/sections/Pillars";
import type { ProcessStep } from "@/components/lp/sections/ProcessSteps";
import type { StatItem } from "@/components/lp/sections/Stats";
import { lawyers, socialProof, waLink } from "@/lib/site";

const whatsapp = lawyers.luiz.whatsapp;

export const genericWhatsappHref = waLink(
  whatsapp,
  "Olá, Dr. Luiz Henrique. Vim pelo site sobre reconhecimento de vínculo de emprego e quero saber quais direitos posso ter mesmo sem carteira assinada."
);

export const headerLinks = [
  { label: "O Vínculo", href: "#entenda" },
  { label: "Seu Caso", href: "#casos" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Advogado", href: "#advogado" },
  { label: "Perguntas Frequentes", href: "#faq" },
];

export const hero = {
  image: "/images/hero-vinculo.jpg",
  imageAlt: "Carteira de trabalho sobre a mesa, símbolo do registro em CTPS",
  title:
    "Trabalhou sem carteira assinada? A Justiça pode reconhecer seus direitos",
  subtitle:
    "Reconhecimento de vínculo empregatício com FGTS, 13º, férias e verbas rescisórias, atendimento em todo o Brasil",
  ctaLabel: "Falar com o Dr. Luiz Henrique agora",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz Henrique. Trabalhei (ou trabalho) sem carteira assinada e quero saber se tenho direito a reconhecimento de vínculo empregatício. Pode me ajudar?"
  ),
};

export const editorialIntro = {
  id: "entenda",
  title:
    "Reconhecimento de vínculo: quando o trabalho sem carteira vira direito reconhecido",
  text: "Reconhecimento de vínculo é a ação que comprova, na Justiça do Trabalho, que existiu uma relação de emprego mesmo sem registro na carteira. Para isso, a lei observa quatro requisitos: o trabalho foi pessoal, feito sempre pela mesma pessoa; habitual, com rotina constante; subordinado, com ordens e horários a cumprir; e remunerado, com pagamento pelo serviço prestado. Presentes esses quatro elementos, pouco importa se existia um contrato de prestação de serviços ou recibo de autônomo no papel. A Justiça do Trabalho analisa a realidade da relação, não o que está escrito no contrato.",
  ctaLabel: "Enviar meu caso para análise",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz Henrique. Trabalhei sem registro na carteira e quero entender se tenho direito ao reconhecimento de vínculo. Pode analisar meu caso?"
  ),
  leftImage: {
    src: "/images/editorial-justica.jpg",
    alt: "Estátua da justiça em prédio do Tribunal do Trabalho",
  },
  rightImage: {
    src: "/images/editorial-livros.jpg",
    alt: "Livros de legislação trabalhista empilhados em escritório de advocacia",
  },
};

export const proofStrip = {
  headline: "Um escritório reconhecido por quem já buscou seus direitos trabalhistas",
  items: [
    "30 anos de atuação",
    "260+ avaliações 5 estrelas no Google",
    "Atendimento em todo o Brasil",
  ],
  href: socialProof.googleReviewsUrl,
};

export const darkSplit = {
  title:
    "Trabalhar sem registro custa caro: sem FGTS, sem 13º, sem INSS, e a demissão pode vir sem nada",
  paragraphs: [
    "Você cumpre horário, recebe ordens e depende daquele trabalho para viver, mas na carteira não existe nada disso. Sem registro, não há FGTS depositado, não há 13º salário, não há férias e o tempo não conta para a aposentadoria.",
    "Quando a demissão chega, muitas vezes não sobra nada: nem aviso prévio, nem seguro desemprego, nem verba rescisória. É como se anos de trabalho tivessem desaparecido, só porque não existia um papel assinado.",
    "Mas a Justiça do Trabalho olha para a realidade, não para o papel. Se existia trabalho pessoal, habitual, subordinado e remunerado, é possível pedir o reconhecimento do vínculo e cobrar os direitos que ficaram para trás.",
  ],
  ctaLabel: "Quero saber se tenho direito a receber",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz Henrique. Trabalhei sem registro e fui demitido sem receber nada. Quero saber se tenho direito a cobrar o que ficou para trás."
  ),
  image: {
    src: "/images/editorial-caneta.jpg",
    alt: "Mão assinando documento com caneta sobre mesa de escritório",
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
    "O reconhecimento de vínculo cabe em diferentes situações. Veja qual delas mais se parece com a sua.",
  items: [
    {
      title: "Trabalho sem registro nenhum",
      description:
        "Você presta serviço com horário fixo, recebe ordens e depende daquele trabalho, mas nunca teve a carteira assinada. Isso não significa que o vínculo não existe perante a lei.",
    },
    {
      title: "Contratado como PJ, mas na prática é empregado",
      description:
        "Você abriu CNPJ ou assinou contrato de prestação de serviços, mas cumpre jornada, segue ordens diretas e trabalha só para essa empresa. O papel de PJ não impede o reconhecimento do vínculo empregatício.",
    },
    {
      title: "Parte do salário paga por fora",
      description:
        "Uma parte do seu salário é registrada na carteira e outra é paga em dinheiro ou por fora, sem constar em nenhum documento. Essa diferença também pode ser cobrada na Justiça do Trabalho.",
    },
    {
      title: "Registro com data ou salário errados",
      description:
        "Sua carteira foi assinada, mas com data de admissão posterior à que você realmente começou a trabalhar, ou com um salário menor do que o que você de fato recebia. A diferença gera direito a correção e a pagamento retroativo.",
    },
  ],
  ctaLabel: "Meu caso é este, quero conversar",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz Henrique. Vi os casos de reconhecimento de vínculo no site e o meu se encaixa em um deles. Pode me orientar?"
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
  title: "Como funciona o processo de reconhecimento de vínculo",
  intro:
    "O processo trabalhista segue etapas claras, do primeiro contato até a decisão final. Veja como funciona.",
  items: [
    {
      title: "Análise do caso e das provas",
      description:
        "Você conta sua história pelo WhatsApp e reúne o que tiver: conversas, comprovantes de pagamento, fotos, escalas ou contatos de testemunhas. Avaliamos o conjunto e explicamos, em linguagem simples, se há elementos para buscar o vínculo.",
    },
    {
      title: "Preparação e ajuizamento da ação",
      description:
        "Reunidas as provas, preparamos a reclamação trabalhista e damos entrada na Justiça do Trabalho, pedindo o reconhecimento do vínculo e os direitos decorrentes.",
    },
    {
      title: "Audiência e acompanhamento até o fim",
      description:
        "Você é acompanhado em cada audiência, com explicações claras sobre o andamento, até o processo terminar em acordo ou em sentença do juiz.",
    },
  ],
  ctaLabel: "Entender se meu caso tem provas suficientes",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz Henrique. Quero entender quais provas preciso reunir para pedir o reconhecimento do meu vínculo empregatício."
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
  ctaLabel: "Falar com o Dr. Luiz Henrique no WhatsApp",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz Henrique. Quero conversar diretamente com o senhor sobre o reconhecimento do meu vínculo de emprego."
  ),
};

export const pillars: { title: string; items: Pillar[]; ctaLabel: string; ctaHref: string } = {
  title: "Por que contar com a HBM Advogados",
  items: [
    {
      title: "Experiência trabalhista",
      description:
        "Mais de 10 anos de atuação do Dr. Luiz Henrique na área trabalhista, dentro de um escritório com 30 anos de história.",
    },
    {
      title: "Atendimento direto e online",
      description:
        "Análise inicial do seu caso pelo WhatsApp, com atendimento 100% online do primeiro contato ao acompanhamento do processo, em qualquer lugar do Brasil.",
    },
    {
      title: "Transparência",
      description:
        "Você entende cada etapa do processo, sem juridiquês, e sabe com clareza quais provas reunir e quais direitos pode buscar.",
    },
  ],
  ctaLabel: "Quero ser atendido com esse cuidado",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz Henrique. Quero iniciar a análise do meu caso de reconhecimento de vínculo empregatício."
  ),
};

export const faq: { id: string; title: string; items: FaqItem[] } = {
  id: "faq",
  title: "Perguntas frequentes sobre reconhecimento de vínculo de emprego",
  items: [
    {
      question: "Trabalhei sem registro, tenho direito a quê?",
      answer:
        "Se for reconhecido o vínculo, você pode buscar o registro retroativo na carteira, o FGTS do período, 13º salário, férias mais um terço, horas extras quando houver, verbas rescisórias e a contagem do tempo para o INSS. Cada caso é analisado individualmente, e não há valor ou resultado garantido de antemão.",
    },
    {
      question: "Como provo o vínculo se nunca tive carteira assinada?",
      answer:
        "A Justiça do Trabalho aceita diferentes tipos de prova, não apenas documentos formais. Conversas de WhatsApp, comprovantes de pagamento, fotos no local de trabalho, escalas e depoimentos de testemunhas podem demonstrar que existia trabalho pessoal, habitual, subordinado e remunerado.",
    },
    {
      question: "Ainda estou trabalhando lá, posso processar mesmo assim?",
      answer:
        "Sim, é possível ajuizar a ação enquanto você ainda está empregado, e existe proteção legal contra retaliação. Também é possível aguardar a saída do emprego, mas nesse caso é importante ficar atento ao prazo para agir.",
    },
    {
      question: "Já saí do emprego faz tempo, ainda dá tempo de processar?",
      answer:
        "Existe um prazo de dois anos, contado a partir da saída do emprego, para ajuizar a ação de reconhecimento de vínculo. Depois desse prazo, o direito de cobrar pode ser perdido, por isso quanto antes você procurar orientação, melhor.",
    },
    {
      question: "Quanto custa contratar o escritório e como funcionam os honorários?",
      answer:
        "A primeira análise do seu caso é feita pelo WhatsApp, sem compromisso. Os honorários são apresentados de forma clara antes de qualquer contratação, sem cobranças escondidas.",
    },
    {
      question: "Moro longe de São Bernardo do Campo, é possível ser atendido?",
      answer:
        "Sim. O atendimento é cem por cento online, do primeiro contato até o acompanhamento do processo, e a atuação do escritório cobre todo o território nacional.",
    },
  ],
};

export const finalCta = {
  title: "O prazo para cobrar seus direitos corre a partir da saída do emprego",
  text: "Cada mês que passa é tempo a menos dentro do prazo de dois anos para buscar o reconhecimento do vínculo. Envie seu caso agora e descubra, sem compromisso, quais direitos você pode buscar.",
  ctaLabel: "Iniciar minha análise sem compromisso",
  ctaHref: waLink(
    whatsapp,
    "Olá, Dr. Luiz Henrique. Vim pelo site e quero iniciar a análise do meu caso de reconhecimento de vínculo de emprego."
  ),
  image: {
    src: "/images/hero-vinculo.jpg",
    alt: "Carteira de trabalho sobre a mesa, símbolo do registro em CTPS",
  },
};

export const footerContent = {
  lawyerLine: `${lawyers.luiz.name}, ${lawyers.luiz.oab}`,
  phoneDisplay: lawyers.luiz.phoneDisplay,
  whatsappHref: genericWhatsappHref,
};

export const seo = {
  title: "Vínculo de Emprego | São Bernardo do Campo",
  description:
    "Trabalhou sem carteira assinada? Busque na Justiça o reconhecimento do vínculo, FGTS, 13º e férias com o Dr. Luiz Henrique, em todo o Brasil.",
  canonical: "https://hbmadvogados.com/vinculo-de-emprego",
  ogTitle: "Reconhecimento de Vínculo: seus direitos mesmo sem carteira assinada",
  ogDescription:
    "Trabalhou sem registro? Fale com o Dr. Luiz Henrique e entenda quais direitos trabalhistas você pode buscar na Justiça.",
  ogImage: "https://hbmadvogados.com/images/hero-vinculo.jpg",
};
