import { Reveal } from "@/components/lp/motion/Reveal";

type ProofStripProps = {
  headline: string;
  items: string[];
  href?: string;
};

/** Slim light strip of credibility marks (NOELA "As seen in"). */
export function ProofStrip({ headline, items, href }: ProofStripProps) {
  const content = (
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
      {items.map((item) => (
        <span
          key={item}
          className="font-display text-lg text-ink/80 md:text-xl"
        >
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <section className="bg-paper-soft pb-20 md:pb-24">
      <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-charcoal">
            {headline}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-7">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-70"
              >
                {content}
              </a>
            ) : (
              content
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
