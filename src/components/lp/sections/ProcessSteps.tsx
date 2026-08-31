import { Reveal } from "@/components/lp/motion/Reveal";

export type ProcessStep = {
  title: string;
  description: string;
};

type ProcessStepsProps = {
  id?: string;
  title: string;
  intro: string;
  items: ProcessStep[];
  ctaLabel?: string;
  ctaHref?: string;
};

/** Dark band with an intro paragraph and numbered steps over hairline columns. */
export function ProcessSteps({
  id,
  title,
  intro,
  items,
  ctaLabel,
  ctaHref,
}: ProcessStepsProps) {
  return (
    <section id={id} className="bg-ink py-20 text-paper-soft md:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <Reveal>
          <h2 className="text-3xl leading-snug md:text-4xl">{title}</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-paper/75">
            {intro}
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-14 max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-paper/15">
          {items.map((step, index) => (
            <Reveal key={step.title} delay={0.12 * (index + 1)}>
              <div className="text-center md:px-8">
                <span className="font-display text-4xl text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-xl text-paper-soft">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/75">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {ctaLabel && ctaHref ? (
          <Reveal delay={0.12 * (items.length + 1)}>
            <div className="mt-14 text-center">
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-paper-soft px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-taupe hover:text-paper-soft"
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
