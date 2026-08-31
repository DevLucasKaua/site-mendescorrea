"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/lp/motion/Reveal";

export type CaseItem = {
  title: string;
  description: string;
};

type CasesListProps = {
  id?: string;
  title: string;
  intro?: string;
  items: CaseItem[];
  ctaLabel?: string;
  ctaHref?: string;
};

/** Light band with an accordion list separated by hairlines (NOELA "Our Solutions"). */
export function CasesList({
  id,
  title,
  intro,
  items,
  ctaLabel,
  ctaHref,
}: CasesListProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id={id} className="bg-paper-soft py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <Reveal>
          <h2 className="text-center text-3xl leading-snug text-ink md:text-4xl">
            {title}
          </h2>
        </Reveal>
        {intro ? (
          <Reveal delay={0.12}>
            <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-charcoal">
              {intro}
            </p>
          </Reveal>
        ) : null}

        <div className="mt-12 border-t border-line">
          {items.map((item, index) => {
            const isOpen = open === index;
            return (
              <Reveal key={item.title} delay={0.08 * index}>
                <div className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="font-display text-lg text-ink md:text-xl">
                      {item.title}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-2xl font-light text-taupe"
                      aria-hidden="true"
                    >
                      +
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 text-sm leading-relaxed text-charcoal">
                          {item.description}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        {ctaLabel && ctaHref ? (
          <Reveal delay={0.2}>
            <div className="mt-10 text-center">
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
