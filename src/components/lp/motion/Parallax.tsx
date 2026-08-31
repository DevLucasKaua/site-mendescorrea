"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  /** Total displacement in pixels across the scroll range. */
  amount?: number;
  className?: string;
};

/** Moves children vertically while the wrapper crosses the viewport. */
export function Parallax({ children, amount = 60, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

type ParallaxBackgroundProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Background layer for heroes: the image inside is oversized (scale) and
 * drifts as the user scrolls past, without exposing edges.
 */
export function ParallaxBackground({
  children,
  className,
}: ParallaxBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        {children}
      </motion.div>
    </div>
  );
}
