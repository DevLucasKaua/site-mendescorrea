"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type HeaderProps = {
  whatsappHref: string;
  links?: { label: string; href: string }[];
};

export function Header({ whatsappHref, links = [] }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-paper-soft/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "shadow-[0_1px_24px_rgba(38,36,31,0.10)]" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-20 md:px-8">
        <Link href="/" aria-label="HBM Advogados, página inicial" className="shrink-0">
          <Image
            src="/images/logo-hbm.png"
            alt="HBM Advogados"
            width={153}
            height={30}
            priority
            className="h-7 w-auto brightness-0 opacity-80 md:h-8"
          />
        </Link>

        <nav aria-label="Seções da página" className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center bg-ink px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-paper-soft transition-colors duration-300 hover:bg-taupe md:px-6"
        >
          Fale conosco
        </a>
      </div>
    </header>
  );
}
