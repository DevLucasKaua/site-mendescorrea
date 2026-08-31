import Image from "next/image";
import { ParallaxBackground } from "@/components/lp/motion/Parallax";
import { Reveal } from "@/components/lp/motion/Reveal";

type FinalCtaProps = {
  id?: string;
  title: string;
  text: string;
  ctaLabel: string;
  ctaHref: string;
  image: { src: string; alt: string };
};

/** Closing dark band over a parallax image with the last WhatsApp call. */
export function FinalCta({
  id,
  title,
  text,
  ctaLabel,
  ctaHref,
  image,
}: FinalCtaProps) {
  return (
    <section id={id} className="relative">
      <ParallaxBackground className="relative flex min-h-[60svh] items-center justify-center overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink-deep/78" />
      </ParallaxBackground>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="text-3xl leading-snug text-paper-soft md:text-5xl">
              {title}
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-paper/80">
              {text}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center justify-center bg-paper-soft px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-taupe hover:text-paper-soft"
            >
              {ctaLabel}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
