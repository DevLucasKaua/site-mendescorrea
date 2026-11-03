import { lawyers, office, socialProof, waLink } from "./site";

export const genericWhatsappHref = waLink(
  lawyers.tiago.whatsapp,
  "Olá. Cheguei pelo site da HBM Advogados e gostaria de uma análise do meu caso."
);

export const laborWhatsappHref = waLink(
  lawyers.luiz.whatsapp,
  "Olá, Dr. Luiz Henrique. Cheguei pelo site da HBM Advogados e gostaria de uma análise do meu caso trabalhista."
);

export const realEstateWhatsappHref = waLink(
  lawyers.tiago.whatsapp,
  "Olá, Dr. Tiago. Cheguei pelo site da HBM Advogados e gostaria de uma análise do meu caso imobiliário."
);

export const trafficWhatsappHref = waLink(
  lawyers.silsi.whatsapp,
  "Olá, Dra. Silsi. Cheguei pelo site da HBM Advogados e gostaria de uma análise do meu caso de trânsito."
);

/** Um WhatsApp por área: usado no "Fale conosco", no contato e no rodapé. */
export const whatsappChannels = [
  {
    label: "Direito Imobiliário",
    person: lawyers.tiago.shortName,
    phone: lawyers.tiago.phoneDisplay,
    href: realEstateWhatsappHref,
  },
  {
    label: "Direito do Trabalho",
    person: lawyers.luiz.shortName,
    phone: lawyers.luiz.phoneDisplay,
    href: laborWhatsappHref,
  },
  {
    label: "Direito de Trânsito",
    person: lawyers.silsi.shortName,
    phone: lawyers.silsi.phoneDisplay,
    href: trafficWhatsappHref,
  },
] as const;

export const nav = {
  links: [
    { label: "Início", href: "/" },
    { label: "Áreas de atuação", href: "/atuacao" },
    { label: "Sobre", href: "/sobre" },
    { label: "Contato", href: "/contato" },
  ],
  cta: { label: "Fale conosco", href: genericWhatsappHref },
} as const;

export const home = {
  hero: {
    title: "HBM Advogados",
    tagline: "Advocacia técnica e humana desde 1988",
    line: "Direito imobiliário, do trabalho, de trânsito e outras áreas, com atuação em todo o Brasil e atendimento 100% online.",
    // Opção moderna pedida pelo cliente; a dos pilares segue em /images/site-hero.jpg
    image: "/images/site-hero-linhas.jpg",
    imageAlt: "Forro de ripas metálicas em linhas paralelas, em preto e branco",
  },
  about: {
    label: "O escritório",
    title: "Mais de três décadas resolvendo conflitos com técnica e respeito",
    paragraphs: [
      `Fundado em março de ${office.foundedYear} em São Bernardo do Campo, o escritório nasceu com a advogada Silsi de Oliveira Mendes Henrique Barbosa e se tornou referência na região em direito administrativo de trânsito.`,
      "De lá para cá, profissionais especializados em diferentes setores do direito chegaram para compor a equipe, expandindo a estrutura e as áreas de atuação, que hoje não encontram limites materiais nem regionais.",
    ],
  },
  credentials: {
    label: "Credenciais",
    title: "Números que resumem a nossa trajetória",
    items: [
      { value: socialProof.yearsOffice, suffix: "+", caption: "anos de advocacia" },
      {
        value: socialProof.googleReviews,
        suffix: "+",
        caption: "avaliações 5 estrelas no Google",
        href: socialProof.googleReviewsUrl,
      },
      { value: socialProof.lawsuits, suffix: "+", caption: "processos conduzidos" },
      { value: 15, suffix: "+", caption: "anos na defesa de compradores de imóveis" },
    ],
  },
  process: {
    label: "Como funciona",
    title: "Do primeiro contato à resolução do seu caso",
    steps: [
      {
        number: "01",
        title: "Análise pelo WhatsApp",
        text: "Você envia o seu caso pelo WhatsApp e fala diretamente com o advogado responsável pela área. Os honorários são apresentados com clareza antes de qualquer contratação.",
      },
      {
        number: "02",
        title: "Via extrajudicial",
        text: "Sempre que possível, buscamos a solução mais rápida: a negociação direta, sem abrir mão da força de um processo bem preparado.",
      },
      {
        number: "03",
        title: "Representação judicial",
        text: "Quando a negociação não resolve, conduzimos a ação com estratégia e acompanhamento próximo, e você entende cada etapa, sem juridiquês.",
      },
    ],
  },
  areas: {
    label: "Áreas de atuação",
    title: "Teses em que somos especialistas",
    ctaLabel: "Ver todas as áreas",
  },
  team: {
    label: "Equipe",
    title: "Sócios que atendem você diretamente",
    text: "O atendimento é 100% online, do primeiro contato ao acompanhamento do processo, com atuação em todo o território nacional.",
  },
  marquee: [
    "Direito Imobiliário",
    "Direito do Trabalho",
    "Direito de Trânsito",
    "Distrato",
    "Atraso de obra",
    "Loteamentos",
    "Multipropriedade",
    "Rescisão indireta",
    "Vínculo de emprego",
    "Suspensão e cassação da CNH",
    "Desde 1988",
  ],
  contact: {
    label: "Contato",
    title: "O primeiro contato é direto pelo WhatsApp, com o advogado da sua área",
  },
} as const;

export const about = {
  hero: {
    title: "Advogados que unem tradição, técnica e atendimento humano",
    image: "/images/site-sobre.jpg",
    imageAlt: "Colunas clássicas em preto e branco",
  },
  history: {
    label: "Nossa história",
    title: "De 1988 aos dias de hoje",
    paragraphs: [
      "Nossa história se iniciou há mais de 30 anos, mais precisamente em março de 1988, quando a advogada Silsi de Oliveira Mendes Henrique Barbosa, sócia-fundadora, iniciou a prática da advocacia no Município de São Bernardo do Campo/SP, com foco no direito administrativo de trânsito, área do direito até hoje pouco conhecida pelos advogados e pela qual nosso escritório de advocacia tornou-se referência na região.",
      "De lá para cá, nesses mais de trinta anos de atividade, profissionais especializados em diferentes setores do direito chegaram para compor a equipe, o que permitiu expandir a estrutura do escritório de advocacia e suas áreas de atuação, que hoje não encontram limites materiais e regionais.",
      "Muitos desafios são enfrentados todos os dias pelos advogados e as dificuldades e responsabilidades são enormes, o que não nos impede de seguir trilhando nosso caminho de sucesso, solucionando conflitos de maneira técnica e eficiente, sempre com respeito aos interesses de nossos clientes e na defesa das prerrogativas funcionais dos advogados.",
    ],
  },
  philosophy: {
    label: "Nossa filosofia",
    title: "Clareza, agilidade e transparência",
    items: [
      {
        title: "Experiência",
        text: "Mais de 30 anos de escritório, com equipe qualificada e resultados construídos caso a caso em todo o país.",
      },
      {
        title: "Agilidade",
        text: "Priorizamos a via extrajudicial, o caminho mais rápido, sem abrir mão da preparação necessária para a via judicial.",
      },
      {
        title: "Transparência",
        text: "Você entende cada etapa do processo, sem juridiquês, e sabe exatamente o que esperar em relação a prazos e valores.",
      },
    ],
  },
  team: {
    label: "Equipe",
    title: "Quem conduz o seu caso",
  },
} as const;

export const contact = {
  hero: {
    title: "Vamos conversar sobre o seu caso",
    text: "Escolha o canal da sua área e fale diretamente com o advogado responsável. Os honorários são apresentados com clareza antes de qualquer contratação.",
    image: "/images/site-contato.jpg",
    imageAlt: "Detalhes arquitetônicos em preto e branco",
  },
  channels: [
    ...whatsappChannels.map((c) => ({
      label: c.label,
      person: c.person,
      detail: c.phone,
      href: c.href,
    })),
    {
      label: "E-mail",
      person: office.nameShort,
      detail: office.email,
      href: `mailto:${office.email}`,
    },
    {
      label: "Instagram",
      person: office.nameShort,
      detail: office.instagram,
      href: office.instagramUrl,
    },
  ],
} as const;
