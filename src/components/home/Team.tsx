import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import ImageReveal from "@/components/motion/ImageReveal";
import { home } from "@/lib/content";
import { lawyers, waLink } from "@/lib/site";

const members = [lawyers.tiago, lawyers.luiz];

export default function Team() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p className="label text-grey-600">{home.team.label}</p>
          </Reveal>
          <div className="md:col-span-9">
            <SplitReveal className="display max-w-3xl text-4xl md:text-6xl">
              {home.team.title}
            </SplitReveal>
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-xl text-sm leading-relaxed text-grey-400">
                {home.team.text}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          {members.map((m, i) => (
            <Reveal key={m.oab} delay={i * 0.15} className="group">
              <ImageReveal className="aspect-3/4 w-full" parallax={5}>
                <Image
                  src={m.photo}
                  alt={m.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="mono-hover object-cover object-top"
                />
              </ImageReveal>
              <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <h3 className="display text-2xl md:text-3xl">{m.name}</h3>
                  <p className="label mt-3 text-grey-600">
                    {m.area} · {m.oab}
                  </p>
                </div>
                <a
                  href={waLink(
                    m.whatsapp,
                    `Olá, ${m.shortName}. Cheguei pelo site da HBM Advogados e gostaria de uma análise do meu caso.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label shrink-0 border border-white px-5 py-3 transition-colors duration-300 hover:bg-white hover:text-black"
                >
                  Falar com {m.shortName.replace("Dr. ", "")}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
