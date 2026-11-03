import type { Metadata } from "next";
import Image from "next/image";
import HeroImage from "@/components/motion/HeroImage";
import ImageReveal from "@/components/motion/ImageReveal";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { genericWhatsappHref, trafficWhatsappHref } from "@/lib/content";
import {
  isExternal,
  lawyers,
  otherAreas,
  practiceAreas,
  trafficFronts,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Áreas de atuação",
  description:
    "Direito imobiliário, do trabalho e de trânsito: distrato, atraso de obra, loteamento, multipropriedade, rescisão indireta, vínculo de emprego e CNH. Também cível, previdenciário, empresarial e tributário.",
  alternates: { canonical: "/atuacao" },
};

export default function AtuacaoPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-black text-white">
        <HeroImage>
          <Image
            src="/images/site-atuacao.jpg"
            alt="Arquitetura brutalista em preto e branco"
            fill
            priority
            sizes="100vw"
            className="mono object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-black/30" />
        </HeroImage>
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-48 md:px-10 md:pb-28 md:pt-64">
          <Reveal delay={0.2}>
            <p className="label text-grey-400">Áreas de atuação</p>
          </Reveal>
          <SplitReveal
            as="h1"
            delay={0.35}
            className="display mt-6 max-w-4xl text-5xl md:text-8xl"
          >
            Atuação ampla, com teses em que somos especialistas
          </SplitReveal>
          <Reveal delay={0.6}>
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-grey-400">
              Direito imobiliário, do trabalho e de trânsito em destaque, além
              de causas cíveis, previdenciárias, empresariais e tributárias.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="flex flex-col gap-24 md:gap-32">
          {practiceAreas.map((area, i) => {
            const lawyer = lawyers[area.lawyer];
            const even = i % 2 === 0;
            const linkProps = isExternal(area.url)
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {};
            return (
              <article
                key={area.slug}
                className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
              >
                <a
                  href={area.url}
                  {...linkProps}
                  className={`group block ${even ? "" : "md:order-2"}`}
                >
                  <ImageReveal className="aspect-4/3 w-full" parallax={6}>
                    <Image
                      src={area.image}
                      alt={area.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="mono object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </ImageReveal>
                </a>
                <div>
                  <Reveal>
                    <p className="label text-grey-600">
                      {String(i + 1).padStart(2, "0")} · {area.field}
                    </p>
                  </Reveal>
                  <a
                    href={area.url}
                    {...linkProps}
                    className="inline-block transition-opacity hover:opacity-60"
                  >
                    <SplitReveal className="display mt-5 text-4xl md:text-5xl">
                      {area.title}
                    </SplitReveal>
                  </a>
                  <Reveal delay={0.1}>
                    <p className="mt-6 max-w-md text-sm leading-relaxed text-grey-600">
                      {area.summary}
                    </p>
                    <p className="label mt-6 text-grey-600">
                      Responsável: {lawyer.shortName}, {lawyer.oab}
                    </p>
                    <a
                      href={area.url}
                      {...linkProps}
                      className="label mt-8 inline-block border border-black px-6 py-4 transition-colors duration-300 hover:bg-black hover:text-white"
                    >
                      {isExternal(area.url)
                        ? `Falar com ${lawyer.shortName} pelo WhatsApp`
                        : "Visitar página da tese"}
                    </a>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="transito" className="bg-black text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
          <div className="grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-3">
              <p className="label text-grey-600">{lawyers.silsi.area}</p>
            </Reveal>
            <div className="md:col-span-9">
              <SplitReveal className="display max-w-3xl text-4xl md:text-6xl">
                Frentes de atuação em Direito de Trânsito
              </SplitReveal>
              <Reveal delay={0.15}>
                <p className="mt-8 max-w-xl text-sm leading-relaxed text-grey-400">
                  A área que deu origem ao escritório, em 1988, e pela qual nos
                  tornamos referência na região. Responsável:{" "}
                  {lawyers.silsi.name}, {lawyers.silsi.oab}.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="mt-16 grid gap-px bg-line-light sm:grid-cols-2 lg:grid-cols-3">
            {trafficFronts.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.1} className="bg-black">
                <div className="flex h-full flex-col p-8 md:p-10">
                  <p className="label text-grey-600">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="display mt-6 text-2xl md:text-3xl">{f.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-grey-400">
                    {f.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <p className="display text-2xl md:text-3xl">
                Atendimento: {lawyers.silsi.phoneDisplay}
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="/direito-de-transito"
                  className="label inline-block w-fit border border-white px-6 py-4 transition-colors duration-300 hover:bg-white hover:text-black"
                >
                  Visitar página da tese
                </a>
                <a
                  href={trafficWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label inline-block w-fit bg-white px-6 py-4 text-black transition-opacity duration-300 hover:opacity-80"
                >
                  Falar com {lawyers.silsi.shortName} pelo WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="outras-areas"
        className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36"
      >
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p className="label text-grey-600">Outras áreas</p>
          </Reveal>
          <div className="md:col-span-9">
            <SplitReveal className="display max-w-3xl text-4xl md:text-6xl">
              Também atuamos em outras áreas do direito
            </SplitReveal>
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-xl text-sm leading-relaxed text-grey-600">
                Ao longo de mais de 30 anos, a equipe cresceu com profissionais
                de diferentes setores do direito. Se o seu caso não está entre
                as teses acima, conte pelo WhatsApp e indicamos o advogado
                responsável.
              </p>
            </Reveal>

            <div className="mt-14 divide-y divide-line border-y hairline">
              {otherAreas.map((a, i) => (
                <Reveal key={a.title} delay={i * 0.06}>
                  <div className="grid gap-2 py-8 md:grid-cols-12 md:items-baseline">
                    <h3 className="display text-2xl md:col-span-5 md:text-3xl">
                      {a.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-grey-600 md:col-span-7">
                      {a.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <a
                href={genericWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="label mt-12 inline-block border border-black px-6 py-4 transition-colors duration-300 hover:bg-black hover:text-white"
              >
                Contar o meu caso pelo WhatsApp
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
