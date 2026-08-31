"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ParallaxBackground } from "@/components/lp/motion/Parallax";

type HeroProps = {
  image: string;
  imageAlt: string;
  title: React.ReactNode;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
};

export function Hero({
  image,
  imageAlt,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
}: HeroProps) {
  return (
    <section className="relative mt-16 md:mt-20">
      <ParallaxBackground className="relative flex min-h-[82svh] items-center justify-center overflow-hidden md:min-h-[86svh]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/70 via-ink-deep/55 to-ink-deep/75" />
      </ParallaxBackground>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl leading-[1.12] text-paper-soft sm:text-5xl md:text-6xl lg:text-[64px]"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-[13px] font-light uppercase tracking-[0.22em] text-paper/85 sm:text-sm"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9"
          >
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-paper-soft px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-taupe hover:text-paper-soft"
            >
              {ctaLabel}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
