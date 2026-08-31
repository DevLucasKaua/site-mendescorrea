"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  className?: string;
  children: ReactNode;
  parallax?: number;
};

/**
 * Reveal de imagem com clip-path + leve zoom, e parallax contínuo depois,
 * como nas imagens full-bleed do site de referência.
 * O filho direto deve ser o elemento da imagem preenchendo o wrapper.
 */
export default function ImageReveal({ className, children, parallax = 8 }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrap,
        { clipPath: "inset(12% 6% 12% 6%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: "power3.inOut",
          scrollTrigger: { trigger: wrap, start: "top 85%", once: true },
        }
      );
      // o zoom precisa cobrir o deslocamento do parallax para não abrir frestas
      const scale = 1 + (parallax * 2) / 100 + 0.02;
      gsap.fromTo(
        inner,
        { yPercent: -parallax, scale },
        {
          yPercent: parallax,
          scale,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, [parallax]);

  return (
    <div ref={wrapRef} className={`overflow-hidden ${className ?? ""}`}>
      <div ref={innerRef} className="relative h-full w-full">
        {children}
      </div>
    </div>
  );
}
