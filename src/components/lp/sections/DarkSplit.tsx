import Image from "next/image";
import { Reveal } from "@/components/lp/motion/Reveal";

type DarkSplitProps = {
  id?: string;
  title: string;
  paragraphs: string[];
  ctaLabel: string;
  ctaHref: string;
  image: { src: string; alt: string };
  imageSide?: "left" | "right";
};

/** Dark band with a full-bleed image on one side and text on the other. */
export function DarkSplit({
  id,
  title,
  paragraphs,
  ctaLabel,
  ctaHref,
  image,
  imageSide = "left",
}: DarkSplitProps) {
  return (
    <section id={id} className="bg-ink text-paper-soft">
      <div
        className={`grid md:grid-cols-2 ${
          imageSide === "right" ? "md:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="relative min-h-[300px] overflow-hidden md:min-h-[520px]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] hover:scale-105"
          />
        </div>

        <div className="flex items-center px-6 py-16 md:px-14 md:py-24 lg:px-20">
          <div>
            <Reveal>
              <h2 className="text-3xl leading-snug md:text-4xl">{title}</h2>
            </Reveal>
            {paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={0.12 * (index + 1)}>
                <p className="mt-5 text-sm leading-relaxed text-paper/75">
                  {paragraph}
                </p>
              </Reveal>
            ))}
            <Reveal delay={0.12 * (paragraphs.length + 1)}>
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
      </div>
    </section>
  );
}
