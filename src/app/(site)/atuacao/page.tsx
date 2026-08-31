import type { Metadata } from "next";
import Image from "next/image";
import HeroImage from "@/components/motion/HeroImage";
import ImageReveal from "@/components/motion/ImageReveal";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { lawyers, practiceAreas } from "@/lib/site";

export const metadata: Metadata = {
  title: "Áreas de atuação",
  description:
    "Direito imobiliário e direito do trabalho: distrato, atraso de obra, distrato de loteamento, rescisão indireta e vínculo de emprego. Atuação em todo o Brasil.",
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
            Teses em que somos especialistas
          </SplitReveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="flex flex-col gap-24 md:gap-32">
          {practiceAreas.map((area, i) => {
            const lawyer = lawyers[area.lawyer];
            const even = i % 2 === 0;
            return (
              <article
                key={area.slug}
                className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
              >
                <a
                  href={area.url}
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
                      className="label mt-8 inline-block border border-black px-6 py-4 transition-colors duration-300 hover:bg-black hover:text-white"
                    >
                      Visitar página da tese
                    </a>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
