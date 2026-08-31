"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

/**
 * Transição de rota: cada página entra com um fade.
 * Importante: sem transform e com clearProps no final, senão o wrapper
 * vira containing block e quebra o position:fixed de navbar e preloader.
 */
export default function Template({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      gsap.set(el, { clearProps: "all" });
      el.classList.remove("opacity-0");
      return;
    }
    const tween = gsap.fromTo(
      el,
      { autoAlpha: 0 },
      {
        autoAlpha: 1,
        duration: 0.6,
        ease: "power2.out",
        onComplete: () => {
          el.classList.remove("opacity-0");
          gsap.set(el, { clearProps: "all" });
        },
      }
    );
    return () => {
      tween.kill();
      el.classList.remove("opacity-0");
      gsap.set(el, { clearProps: "all" });
    };
  }, []);

  return (
    <div ref={ref} className="opacity-0">
      {children}
    </div>
  );
}
