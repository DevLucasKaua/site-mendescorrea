import Image from "next/image";
import { Parallax } from "@/components/lp/motion/Parallax";
import { Reveal } from "@/components/lp/motion/Reveal";

type EditorialIntroProps = {
  id?: string;
  title: string;
  text: string;
  ctaLabel: string;
  ctaHref: string;
  leftImage: { src: string; alt: string };
  rightImage: { src: string; alt: string };
};

/** Light band: centered serif statement flanked by two editorial images. */
export function EditorialIntro({
  id,
  title,
  text,
  ctaLabel,
  ctaHref,
  leftImage,
  rightImage,
}: EditorialIntroProps) {
  return (
    <section id={id} className="bg-paper-soft py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1fr_1.4fr_1fr] md:gap-8 md:px-8">
        <Reveal direction="left" className="hidden md:block">
          <Parallax amount={30}>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={leftImage.src}
                alt={leftImage.alt}
                fill
                sizes="(min-width: 768px) 25vw, 0px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Parallax>
        </Reveal>

        <div className="text-center">
          <Reveal>
            <h2 className="text-3xl leading-snug text-ink md:text-4xl">
              {title}
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-charcoal">
              {text}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center bg-ink px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-paper-soft transition-colors duration-300 hover:bg-taupe"
            >
              {ctaLabel}
            </a>
          </Reveal>
        </div>

        <Reveal direction="right" className="hidden md:block">
          <Parallax amount={-30}>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={rightImage.src}
                alt={rightImage.alt}
                fill
                sizes="(min-width: 768px) 25vw, 0px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
