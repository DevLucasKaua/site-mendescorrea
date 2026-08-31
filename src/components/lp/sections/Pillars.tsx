import { Reveal } from "@/components/lp/motion/Reveal";

export type Pillar = {
  title: string;
  description: string;
};

type PillarsProps = {
  id?: string;
  title: string;
  items: Pillar[];
  ctaLabel?: string;
  ctaHref?: string;
};

/** Light band with three numbered pillars over hairline columns. */
export function Pillars({ id, title, items, ctaLabel, ctaHref }: PillarsProps) {
  return (
    <section id={id} className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <h2 className="text-center text-3xl leading-snug text-ink md:text-4xl">
            {title}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
          {items.map((pillar, index) => (
            <Reveal key={pillar.title} delay={0.12 * index}>
              <div className="text-center md:px-8">
                <span className="font-display text-4xl text-taupe">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-xl text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {ctaLabel && ctaHref ? (
          <Reveal delay={0.36}>
            <div className="mt-14 text-center">
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-ink px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-paper-soft transition-colors duration-300 hover:bg-taupe"
              >
                {ctaLabel}
              </a>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
