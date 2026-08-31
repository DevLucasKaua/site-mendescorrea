"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

/** Cortina de abertura: o monograma aparece e a tela sobe revelando o site. */
export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(raf);
    }

    const tl = gsap.timeline({ onComplete: () => setDone(true) });
    tl.to(el.querySelector("[data-mark]"), {
      autoAlpha: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
    })
      .to(el.querySelector("[data-mark]"), {
        autoAlpha: 0,
        y: -24,
        duration: 0.5,
        ease: "power2.in",
        delay: 0.35,
      })
      .to(el, {
        yPercent: -100,
        duration: 0.9,
        ease: "power4.inOut",
      });

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="fixed inset-0 z-100 flex items-center justify-center bg-black"
    >
      <Image
        data-mark
        src="/images/logo-hbm.png"
        alt="HBM Advogados"
        width={306}
        height={60}
        priority
        className="h-10 w-auto translate-y-6 opacity-0 brightness-0 invert md:h-12"
      />
    </div>
  );
}
