import Image from "next/image";
import ImageReveal from "@/components/motion/ImageReveal";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { office, socialProof } from "@/lib/site";

export default function Office() {
  return (
    <section className="border-y hairline">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <ImageReveal className="aspect-4/3 w-full md:col-span-5" parallax={5}>
            <Image
              src="/images/editorial-chaves.jpg"
              alt="Chaves de imóvel sobre a mesa"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="mono object-cover"
            />
          </ImageReveal>
          <div className="md:col-span-7 md:pl-8">
            <Reveal>
              <p className="label text-grey-600">Escritório</p>
            </Reveal>
            <SplitReveal
              as="p"
              className="display mt-6 text-3xl leading-tight md:text-5xl"
            >
              São Bernardo do Campo, atuação em todo o Brasil
            </SplitReveal>
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <Reveal delay={0.1}>
                <p className="label text-grey-600">Endereço</p>
                <p className="mt-5 text-sm leading-relaxed text-grey-600">
                  {office.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="label text-grey-600">Atendimento</p>
                <p className="mt-5 text-sm leading-relaxed text-grey-600">
                  100% online, do primeiro contato ao acompanhamento do
                  processo. Desde {office.foundedYear} em São Bernardo do
                  Campo, com mais de {socialProof.googleReviews} avaliações 5
                  estrelas no Google.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
