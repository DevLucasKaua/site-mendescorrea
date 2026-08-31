"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/lp/motion/Reveal";

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqProps = {
  id?: string;
  title: string;
  items: FaqItem[];
};

export function Faq({ id, title, items }: FaqProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id={id} className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <Reveal>
          <h2 className="text-center text-3xl leading-snug text-ink md:text-4xl">
            {title}
          </h2>
        </Reveal>

        <div className="mt-12 border-t border-line">
          {items.map((item, index) => {
            const isOpen = open === index;
            return (
              <Reveal key={item.question} delay={0.06 * index}>
                <div className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="text-sm font-medium text-ink md:text-base">
                      {item.question}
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
                        <p className="pb-6 text-sm leading-relaxed text-charcoal">
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
