import Image from "next/image";
import { Parallax } from "@/components/lp/motion/Parallax";
import { Reveal } from "@/components/lp/motion/Reveal";

type LawyerProfileProps = {
  id?: string;
  title: string;
  name: string;
  credentials: string;
  paragraphs: readonly string[];
  photo: { src: string; alt: string };
  ctaLabel: string;
  ctaHref: string;
};

/** Dark band presenting the responsible lawyer (NOELA bottom feature). */
export function LawyerProfile({
  id,
  title,
  name,
  credentials,
  paragraphs,
  photo,
  ctaLabel,
  ctaHref,
}: LawyerProfileProps) {
  return (
    <section id={id} className="bg-ink text-paper-soft">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[2fr_3fr] md:gap-14 md:px-8 md:py-24">
        <Reveal direction="left">
          <Parallax amount={26}>
            <div className="relative mx-auto aspect-[3/4] max-w-sm overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 768px) 33vw, 90vw"
                className="object-cover object-top"
              />
            </div>
          </Parallax>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="text-3xl leading-snug md:text-4xl">{title}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 font-display text-xl text-gold">{name}</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-paper/60">
              {credentials}
            </p>
          </Reveal>
          {paragraphs.map((paragraph, index) => (
            <Reveal key={index} delay={0.12 * (index + 2)}>
              <p className="mt-5 text-sm leading-relaxed text-paper/75">
                {paragraph}
              </p>
            </Reveal>
          ))}
          <Reveal delay={0.12 * (paragraphs.length + 2)}>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center bg-paper-soft px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-taupe hover:text-paper-soft"
            >
              {ctaLabel}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
