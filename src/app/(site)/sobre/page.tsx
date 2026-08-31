import type { Metadata } from "next";
import Image from "next/image";
import HeroImage from "@/components/motion/HeroImage";
import ImageReveal from "@/components/motion/ImageReveal";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { about } from "@/lib/content";
import { lawyers, office, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre o escritório",
  description:
    "Mais de 30 anos de advocacia em São Bernardo do Campo/SP. Conheça a história da HBM Advogados e os sócios responsáveis pelas áreas imobiliária e trabalhista.",
  alternates: { canonical: "/sobre" },
};

const members = [lawyers.tiago, lawyers.luiz];

const credentials = [
  {
    title: "Graduação em Direito",
    detail: "Universidade Presbiteriana Mackenzie",
  },
  {
    title: "Pós-graduação em Direito Civil e Processo Civil",
    detail: `${lawyers.tiago.shortName} · Área imobiliária`,
  },
  {
    title: "Pós-graduação em Direito e Processo do Trabalho",
    detail: "Escola Paulista de Direito (EPD)",
  },
  {
    title: "Atuação junto ao JEC Central (anexo Mackenzie) do TJSP",
    detail: lawyers.luiz.shortName,
  },
  {
    title: "Atuação junto à Procuradoria da República em SP (MPF)",
    detail: lawyers.luiz.shortName,
  },
  {
    title: "Cursos de advocacia e consultoria trabalhista",
    detail: "Damásio, Ênfase e Advocacia na Prática",
  },
] as const;

export default function SobrePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-black text-white">
        <HeroImage>
          <Image
            src={about.hero.image}
            alt={about.hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="mono object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-black/30" />
        </HeroImage>
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-48 md:px-10 md:pb-28 md:pt-64">
          <Reveal delay={0.2}>
            <p className="label text-grey-400">Sobre o escritório</p>
          </Reveal>
          <SplitReveal
            as="h1"
            delay={0.35}
            className="display mt-6 max-w-5xl text-5xl md:text-7xl"
          >
            {about.hero.title}
          </SplitReveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p className="label text-grey-600">{about.history.label}</p>
          </Reveal>
          <div className="md:col-span-9">
            <SplitReveal className="display max-w-3xl text-4xl md:text-6xl">
              {about.history.title}
            </SplitReveal>
            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
              <div className="space-y-6">
                {about.history.paragraphs.map((p, i) => (
                  <Reveal key={i} delay={i * 0.1}>
                    <p className="text-sm leading-relaxed text-grey-600">{p}</p>
                  </Reveal>
                ))}
              </div>
              <ImageReveal className="group aspect-3/4 w-full self-start" parallax={6}>
                <Image
                  src="/images/editorial-livros.jpg"
                  alt="Biblioteca jurídica do escritório"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="mono-hover object-cover"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
          <div className="grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-3">
              <p className="label text-grey-600">{about.philosophy.label}</p>
            </Reveal>
            <SplitReveal className="display text-4xl md:col-span-9 md:text-6xl">
              {about.philosophy.title}
            </SplitReveal>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line-light">
            {about.philosophy.items.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 0.12}
                className="md:px-10 md:first:pl-0 md:last:pr-0"
              >
                <p className="label text-grey-600">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="display mt-6 text-2xl md:text-3xl">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-grey-400">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="equipe" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p className="label text-grey-600">{about.team.label}</p>
          </Reveal>
          <SplitReveal className="display text-4xl md:col-span-9 md:text-6xl">
            {about.team.title}
          </SplitReveal>
        </div>

        <div className="mt-16 flex flex-col gap-24">
          {members.map((m, i) => (
            <article
              key={m.oab}
              className="grid items-start gap-10 md:grid-cols-2 md:gap-16"
            >
              <ImageReveal
                className={`group aspect-3/4 w-full max-w-md ${i % 2 ? "md:order-2 md:justify-self-end" : ""}`}
                parallax={5}
              >
                <Image
                  src={m.photo}
                  alt={m.name}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="mono-hover object-cover object-top"
                />
              </ImageReveal>
              <div>
                <SplitReveal as="h3" className="display text-3xl md:text-4xl">
                  {m.name}
                </SplitReveal>
                <Reveal delay={0.1}>
                  <p className="label mt-4 text-grey-600">
                    {m.area} · {m.oab}
                  </p>
                  <div className="mt-8 max-w-lg space-y-5">
                    {m.bio.map((p, j) => (
                      <p key={j} className="text-sm leading-relaxed text-grey-600">
                        {p}
                      </p>
                    ))}
                  </div>
                  <a
                    href={waLink(
                      m.whatsapp,
                      `Olá, ${m.shortName}. Cheguei pelo site da HBM Advogados e gostaria de uma análise do meu caso.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label mt-10 inline-block border border-black px-6 py-4 transition-colors duration-300 hover:bg-black hover:text-white"
                  >
                    Falar com {m.shortName}
                  </a>
                </Reveal>
              </div>
            </article>
          ))}
        </div>

        <Reveal className="mt-24 border-t hairline pt-10">
          <p className="max-w-2xl text-sm leading-relaxed text-grey-600">
            Sócia-fundadora: Silsi de Oliveira Mendes Henrique Barbosa, que
            iniciou a advocacia em {office.foundedYear} e segue à frente do
            escritório, referência regional em direito administrativo de
            trânsito.
          </p>
        </Reveal>
      </section>

      <section className="border-t hairline">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
          <div className="grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-3">
              <p className="label text-grey-600">Formação e credenciais</p>
            </Reveal>
            <div className="md:col-span-9">
              <SplitReveal className="display max-w-3xl text-4xl md:text-6xl">
                Base acadêmica sólida, atualização constante
              </SplitReveal>
              <ul className="mt-14 divide-y divide-line border-y hairline">
                {credentials.map((c) => (
                  <Reveal key={c.title}>
                    <li className="flex flex-wrap items-baseline justify-between gap-2 py-5">
                      <span className="display text-xl md:text-2xl">{c.title}</span>
                      <span className="label text-grey-600">{c.detail}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
