import Link from "next/link";
import SplitReveal from "@/components/motion/SplitReveal";
import Reveal from "@/components/motion/Reveal";
import ImageReveal from "@/components/motion/ImageReveal";
import Image from "next/image";
import { home } from "@/lib/content";

export default function AboutIntro() {
  return (
    <section className="bg-white pt-24 md:pt-36">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-10">
        <Reveal className="md:col-span-3">
          <p className="label text-grey-600">{home.about.label}</p>
        </Reveal>
        <div className="md:col-span-9">
          <SplitReveal className="display max-w-3xl text-4xl md:text-6xl">
            {home.about.title}
          </SplitReveal>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {home.about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.12}>
                <p className="text-sm leading-relaxed text-grey-600">{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="mt-10">
            <Link
              href="/sobre"
              className="label inline-block border border-black px-6 py-4 transition-colors duration-300 hover:bg-black hover:text-white"
            >
              Conheça o escritório
            </Link>
          </Reveal>
        </div>
      </div>

      {/* Imagem full-bleed com o mesmo parallax de scroll do hero */}
      <ImageReveal
        className="mt-20 h-[50svh] w-full md:h-[65svh]"
        parallax={12}
      >
        <Image
          src="/images/site-escritorio.jpg"
          alt="Reunião de trabalho no escritório"
          fill
          sizes="100vw"
          className="mono object-cover"
        />
      </ImageReveal>
    </section>
  );
}
