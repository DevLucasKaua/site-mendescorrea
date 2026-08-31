import Image from "next/image";
import SplitReveal from "@/components/motion/SplitReveal";
import Reveal from "@/components/motion/Reveal";
import HeroImage from "@/components/motion/HeroImage";
import { home } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-black text-white">
      <HeroImage>
        <Image
          src={home.hero.image}
          alt={home.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="mono object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/15 to-black/25" />
      </HeroImage>

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-40 md:px-10 md:pb-20">
        <Reveal delay={0.2}>
          <p className="label text-grey-400">
            Advocacia desde 1988 · São Bernardo do Campo · Brasil
          </p>
        </Reveal>
        <SplitReveal
          as="h1"
          delay={0.35}
          className="display mt-6 text-[17vw] leading-[0.9] md:text-[10vw]"
        >
          HBM Advogados
        </SplitReveal>
        <div className="mt-10 flex flex-col gap-8 border-t border-line-light pt-8 md:flex-row md:items-end md:justify-between">
          <SplitReveal
            as="p"
            delay={0.6}
            className="display max-w-md text-2xl md:text-3xl"
          >
            {home.hero.tagline}
          </SplitReveal>
          <Reveal delay={0.8}>
            <p className="max-w-sm text-sm leading-relaxed text-grey-400">
              {home.hero.line}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
