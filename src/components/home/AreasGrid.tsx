import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { genericWhatsappHref, home } from "@/lib/content";
import { practiceAreas } from "@/lib/site";

export default function AreasGrid() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <Reveal>
            <p className="label text-grey-600">{home.areas.label}</p>
          </Reveal>
          <SplitReveal className="display mt-6 max-w-2xl text-4xl md:text-6xl">
            {home.areas.title}
          </SplitReveal>
        </div>
        <Reveal>
          <Link
            href="/atuacao"
            className="label inline-block border border-black px-6 py-4 transition-colors duration-300 hover:bg-black hover:text-white"
          >
            {home.areas.ctaLabel}
          </Link>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {/* 6ª célula: CTA que completa a grade de 2 linhas */}
        {practiceAreas.map((area, i) => (
          <Reveal key={area.slug} delay={(i % 3) * 0.1}>
            <a href={area.url} className="group block">
              <div className="relative aspect-4/3 overflow-hidden bg-grey-200">
                <Image
                  src={area.image}
                  alt={area.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="mono object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="label text-grey-600">{area.field}</p>
                  <h3 className="display mt-2 text-2xl md:text-3xl">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-grey-600">
                    {area.description}
                  </p>
                </div>
                <span className="label mt-1 shrink-0 underline-offset-4 group-hover:underline">
                  Visitar
                </span>
              </div>
            </a>
          </Reveal>
        ))}
        <Reveal delay={0.2}>
          <a
            href={genericWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex aspect-4/3 flex-col justify-between bg-black p-8 text-white transition-colors duration-500 hover:bg-grey-100 hover:text-black md:p-10"
          >
            <p className="label text-grey-600">Outro caso?</p>
            <div>
              <h3 className="display text-2xl md:text-3xl">
                Não encontrou a sua situação
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-grey-400 transition-colors duration-500 group-hover:text-grey-600">
                O escritório atua em outras frentes do direito imobiliário e
                trabalhista. Conte o seu caso pelo WhatsApp e fale diretamente
                com o advogado responsável.
              </p>
              <span className="label mt-6 inline-block underline underline-offset-8">
                Falar agora
              </span>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
