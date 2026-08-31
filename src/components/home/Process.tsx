import Image from "next/image";
import ImageReveal from "@/components/motion/ImageReveal";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { home } from "@/lib/content";

const stepImages = [
  { src: "/images/editorial-caneta.jpg", alt: "Caneta sobre documentos" },
  { src: "/images/editorial-contrato.jpg", alt: "Assinatura de contrato" },
  { src: "/images/editorial-justica.jpg", alt: "Símbolo da justiça" },
];

export default function Process() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-3">
          <p className="label text-grey-600">{home.process.label}</p>
        </Reveal>
        <SplitReveal className="display max-w-3xl text-4xl md:col-span-9 md:text-6xl">
          {home.process.title}
        </SplitReveal>
      </div>

      <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
        {home.process.steps.map((step, i) => (
          <Reveal key={step.number} delay={i * 0.12}>
            <ImageReveal className="aspect-3/2 w-full" parallax={4}>
              <Image
                src={stepImages[i].src}
                alt={stepImages[i].alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="mono object-cover"
              />
            </ImageReveal>
            <p className="label mt-8 text-grey-600">{step.number}</p>
            <h3 className="display mt-4 text-2xl md:text-3xl">{step.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-grey-600">{step.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
