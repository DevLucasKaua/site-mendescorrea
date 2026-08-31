"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Props = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  delay?: number;
};

/**
 * Headline reveal no estilo do site de referência: o texto é quebrado em
 * linhas mascaradas e cada linha sobe com stagger quando entra na viewport.
 */
export default function SplitReveal({
  as = "h2",
  className,
  children,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      SplitText.create(el, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.1,
            ease: "power4.out",
            stagger: 0.09,
            delay,
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
            // desfaz a máscara ao terminar: overflow hidden + line-height
            // apertado cortavam descendentes como o "g"
            onComplete: () => self.revert(),
          }),
      });
    }, el);

    return () => ctx.revert();
  }, [delay]);

  const Tag = as;
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
