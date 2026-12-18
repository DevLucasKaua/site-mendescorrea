export const office = {
  nameFull: "Henrique Barbosa & Mendes Advogados Associados",
  nameShort: "HBM Advogados",
  address:
    "Av. Armando Ítalo Setti, 520, 4º andar, sala 41, Centro, São Bernardo do Campo/SP, CEP 09760-281",
  addressLines: [
    "Av. Armando Ítalo Setti, 520",
    "4º andar, sala 41, Centro",
    "São Bernardo do Campo/SP",
    "CEP 09760-281",
  ],
  email: "atendimento@hbmadvogados.com",
  instagram: "@hbm.advogados",
  instagramUrl: "https://www.instagram.com/hbm.advogados",
  site: "https://hbmadvogados.com",
  foundedYear: 1988,
  legalEntity:
    "SILSI DE OLIVEIRA MENDES H. BARBOSA SOCIEDADE INDIVIDUAL DE ADVOCACIA",
  cnpj: "26.360.168/0001-00",
  legalNotice:
    "Este site pertence a um escritório de advocacia e destina-se exclusivamente à prestação de serviços jurídicos. Não se trata de órgão governamental, operação financeira ou promessa de resultado.",
} as const;

export const lawyers = {
  luiz: {
    name: "Dr. Luiz Henrique Mendes Corrêa",
    shortName: "Dr. Luiz Henrique",
    oab: "OAB/SP 389.976",
    phoneDisplay: "(11) 97053-2296",
    whatsapp: "5511970532296",
    photo: "/images/dr-luiz.jpg",
    area: "Direito do Trabalho",
    bio: [
      "Sócio e advogado responsável pela área trabalhista, inscrito na OAB/SP sob o nº 389.976. Graduado em Direito pela Universidade Presbiteriana Mackenzie, em São Paulo, e pós-graduado em Direito e Processo do Trabalho pela Escola Paulista de Direito (EPD).",
      "Atuou junto ao Juizado Especial Cível Central (anexo Mackenzie) do Tribunal de Justiça de São Paulo e à Procuradoria da República no Estado de São Paulo (Ministério Público Federal). Advoga desde 2016, com mais de 10 anos dedicados à área trabalhista.",
      "Entre os cursos de aprofundamento, destacam-se Advocacia Trabalhista (Damásio Educacional), Reforma Trabalhista (Curso Ênfase), Consultoria Trabalhista (Advocacia na Prática) e Treinamento Avançado em Advocacia Consultiva Trabalhista, Compliance e Auditoria.",
    ],
  },
  tiago: {
    name: "Dr. Tiago José Mendes Corrêa",
    shortName: "Dr. Tiago",
    oab: "OAB/SP 324.999",
    phoneDisplay: "(11) 94544-2113",
    whatsapp: "5511945442113",
    photo: "/images/dr-tiago.jpg",
    area: "Direito Imobiliário",
    bio: [
      "Sócio e advogado responsável pela área imobiliária, inscrito na OAB/SP sob o nº 324.999. Graduado em Direito pela Universidade Presbiteriana Mackenzie e pós-graduado em Direito Civil e em Processo Civil.",
      "Há 15 anos atua na defesa de compradores de imóveis em todo o país, em casos de atraso de obra, distrato e revisão contratual, à frente de uma equipe especializada em direito imobiliário.",
    ],
  },
  silsi: {
    name: "Dra. Silsi de Oliveira Mendes Henrique Barbosa",
    shortName: "Dra. Silsi",
    oab: "OAB/SP 96.122",
    phoneDisplay: "(11) 98476-0016",
    whatsapp: "5511984760016",
    photo: "/images/dra-silsi.jpg",
    area: "Direito de Trânsito",
    bio: [
      "Sócia-fundadora do escritório, inscrita na OAB/SP sob o nº 96.122. Iniciou a prática da advocacia em março de 1988, em São Bernardo do Campo/SP, com foco no direito administrativo de trânsito.",
      "Ao longo de mais de três décadas, tornou o escritório referência regional em uma área do direito ainda pouco conhecida pelos advogados, na defesa de condutores e de profissionais credenciados ao DETRAN/SP.",
    ],
  },
} as const;

export const socialProof = {
  yearsOffice: 30,
  googleReviews: 260,
  lawsuits: 2000,
  googleReviewsUrl:
    "https://www.google.com/search?q=hbm+advogados#lrd=0x94ce433cc9646647:0x1dd007ad3abf531a,1,,,,",
} as const;

export type PracticeArea = {
  slug: string;
  title: string;
  field: "Direito Imobiliário" | "Direito do Trabalho" | "Direito de Trânsito";
  lawyer: keyof typeof lawyers;
  description: string;
  summary: string;
  image: string;
  url: string;
};

export const practiceAreas: readonly PracticeArea[] = [
  {
    slug: "distrato",
    title: "Distrato imobiliário",
    field: "Direito Imobiliário",
    lawyer: "tiago",
    description:
      "Desistiu da compra de apartamento na planta, lote ou multipropriedade? Recupere seus valores.",
    summary:
      "Para quem desistiu da compra de um imóvel e quer reaver o que pagou. Na maioria dos casos, a lei permite buscar a devolução de 75% a 100% dos valores, pela via extrajudicial ou judicial.",
    image: "/images/hero-distrato.jpg",
    url: "/distrato",
  },
  {
    slug: "atraso-de-obra",
    title: "Atraso de obra",
    field: "Direito Imobiliário",
    lawyer: "tiago",
    description:
      "Obra atrasada? Rescisão com devolução ou indenização pelo atraso na entrega.",
    summary:
      "Quando a construtora não entrega no prazo, o comprador pode escolher entre rescindir o contrato com devolução dos valores ou manter o imóvel e buscar indenização pelo atraso.",
    image: "/images/hero-atraso-obra.jpg",
    url: "/atraso-de-obra",
  },
  {
    slug: "distrato-de-loteamento",
    title: "Distrato de loteamento",
    field: "Direito Imobiliário",
    lawyer: "tiago",
    description:
      "Cancele a compra do seu lote e receba de volta os valores pagos, atualizados.",
    summary:
      "Para quem comprou lote ou terreno e quer desistir: parcelas que pesam, infraestrutura prometida que não chega ou obras paradas. A Lei do Parcelamento do Solo protege o comprador.",
    image: "/images/hero-loteamento.jpg",
    url: "/distrato-de-loteamento",
  },
  {
    slug: "distrato-de-multipropriedade",
    title: "Distrato de multipropriedade",
    field: "Direito Imobiliário",
    lawyer: "tiago",
    description:
      "Comprou uma cota de multipropriedade e se arrependeu? Cancele e recupere o que pagou.",
    summary:
      "Para quem comprou fração de imóvel em resort ou hotel e não quer mais seguir com as parcelas e taxas de manutenção. É possível buscar o distrato com devolução dos valores pagos, pela via extrajudicial ou judicial.",
    image: "/images/hero-multipropriedade.jpg",
    url: "/distrato",
  },
  {
    slug: "rescisao-indireta",
    title: "Rescisão indireta",
    field: "Direito do Trabalho",
    lawyer: "luiz",
    description:
      "Saia de um emprego que descumpre a lei sem abrir mão das suas verbas rescisórias.",
    summary:
      "Quando o empregador comete falta grave, o art. 483 da CLT permite encerrar o contrato recebendo as mesmas verbas de uma demissão sem justa causa: a justa causa aplicada ao contrário.",
    image: "/images/hero-rescisao.jpg",
    url: "/rescisao-indireta",
  },
  {
    slug: "vinculo-de-emprego",
    title: "Vínculo de emprego",
    field: "Direito do Trabalho",
    lawyer: "luiz",
    description:
      "Trabalhou sem registro em carteira? Reconheça seu vínculo e seus direitos na Justiça.",
    summary:
      "Trabalho pessoal, habitual, subordinado e remunerado configura vínculo, mesmo sem carteira assinada ou sob contrato PJ. O reconhecimento garante FGTS, 13º, férias e verbas rescisórias.",
    image: "/images/hero-vinculo.jpg",
    url: "/vinculo-de-emprego",
  },
  {
    slug: "direito-de-transito",
    title: "Direito de Trânsito",
    field: "Direito de Trânsito",
    lawyer: "silsi",
    description:
      "Suspensão ou cassação da CNH, recursos no DETRAN/SP e defesa de credenciados.",
    summary:
      "A área que deu origem ao escritório, em 1988. Defesa de motoristas em processos de suspensão e cassação da CNH, recursos administrativos perante o DETRAN/SP, ações judiciais e defesa de despachantes, CFCs e credenciados.",
    image: "/images/hero-transito.jpg",
    url: "/direito-de-transito",
  },
] as const;

export const trafficFronts = [
  {
    title: "Suspensão da CNH",
    text: "Defesa em processos de suspensão do direito de dirigir.",
  },
  {
    title: "Cassação da CNH",
    text: "Atuação técnica em processos de cassação da habilitação.",
  },
  {
    title: "Irregularidades de condutores",
    text: "Defesa de motoristas em processos por irregularidades.",
  },
  {
    title: "Agentes credenciados ao DETRAN/SP",
    text: "Defesa de despachantes, CFCs e credenciados em processos sancionatórios.",
  },
  {
    title: "Recursos administrativos",
    text: "Elaboração de defesas e recursos perante o DETRAN/SP.",
  },
  {
    title: "Ações judiciais",
    text: "Medidas judiciais relacionadas ao direito de dirigir.",
  },
] as const;

/** Áreas atendidas sem página própria; o contato vai pelo WhatsApp geral. */
export const otherAreas = [
  {
    title: "Direito Cível",
    text: "Ações indenizatórias contra seguradoras, por erro médico, fraudes bancárias e outras disputas do dia a dia.",
  },
  {
    title: "Direito do Trabalho",
    text: "Além das teses em destaque, demais demandas trabalhistas de empregados, do vínculo às verbas rescisórias.",
  },
  {
    title: "Direito Previdenciário",
    text: "Aposentadorias, benefícios e revisões junto ao INSS.",
  },
  {
    title: "Direito Empresarial",
    text: "Contratos, assessoria e disputas envolvendo empresas e sócios.",
  },
  {
    title: "Direito Tributário",
    text: "Defesa de pessoas e empresas em questões fiscais e tributárias.",
  },
] as const;

export function isExternal(href: string) {
  return href.startsWith("http");
}

export function waLink(whatsapp: string, message: string) {
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
}
