import type { Metadata } from "next";
import Image from "next/image";
import HeroImage from "@/components/motion/HeroImage";
import ImageReveal from "@/components/motion/ImageReveal";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { contact } from "@/lib/content";
import { office } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a HBM Advogados pelo WhatsApp, e-mail ou Instagram. Atendimento 100% online, com atuação em todo o Brasil.",
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-black text-white">
        <HeroImage>
          <Image
            src={contact.hero.image}
            alt={contact.hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="mono object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-black/30" />
        </HeroImage>
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-48 md:px-10 md:pb-28 md:pt-64">
          <Reveal delay={0.2}>
            <p className="label text-grey-400">Contato</p>
          </Reveal>
          <SplitReveal
            as="h1"
            delay={0.35}
            className="display mt-6 max-w-4xl text-5xl md:text-8xl"
          >
            {contact.hero.title}
          </SplitReveal>
          <Reveal delay={0.6}>
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-grey-400">
              {contact.hero.text}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="divide-y divide-line border-y hairline">
              {contact.channels.map((c, i) => (
                <Reveal key={c.label} delay={i * 0.08}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid gap-2 py-8 transition-opacity hover:opacity-60 md:grid-cols-12 md:items-baseline"
                  >
                    <span className="label text-grey-600 md:col-span-4">
                      {c.label}
                    </span>
                    <span className="display text-2xl md:col-span-5 md:text-3xl">
                      {c.detail}
                    </span>
                    <span className="label text-grey-600 md:col-span-3 md:text-right">
                      {c.person}
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <ImageReveal className="aspect-4/3 w-full" parallax={5}>
              <Image
                src="/images/editorial-reuniao.jpg"
                alt="Atendimento no escritório"
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="mono object-cover"
              />
            </ImageReveal>
            <Reveal delay={0.1}>
              <p className="label mt-10 text-grey-600">Endereço</p>
              <p className="display mt-6 text-2xl leading-snug">
                {office.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="mt-8 text-sm leading-relaxed text-grey-600">
                O atendimento é 100% online, do primeiro contato ao
                acompanhamento do processo, com atuação em todo o território
                nacional.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
