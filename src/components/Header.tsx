"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/content";
import { office } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("overflow-hidden", open);
    return () => document.documentElement.classList.remove("overflow-hidden");
  }, [open]);

  // Todas as páginas abrem com hero escuro, exceto /legal, que é branca.
  const darkHero = pathname !== "/legal";
  const light = !scrolled && !open && darkHero;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled && !open ? "bg-white/95 backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-10">
          <Link href="/" aria-label={office.nameShort} className="relative z-50">
            <Image
              src="/images/logo-hbm.png"
              alt={office.nameShort}
              width={153}
              height={30}
              priority
              className={`h-[26px] w-auto transition-[filter] duration-500 ${
                light || open ? "brightness-0 invert" : "brightness-0"
              }`}
            />
          </Link>

          <nav className="hidden items-center gap-10 lg:flex">
            {nav.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`label transition-opacity hover:opacity-50 ${
                  light ? "text-white" : "text-black"
                } ${pathname === l.href ? "underline underline-offset-8" : ""}`}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={nav.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`label border px-5 py-3 transition-colors duration-300 ${
                light
                  ? "border-white text-white hover:bg-white hover:text-black"
                  : "border-black text-black hover:bg-black hover:text-white"
              }`}
            >
              {nav.cta.label}
            </a>
          </nav>

          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`label relative z-50 lg:hidden ${
              light || open ? "text-white" : "text-black"
            }`}
          >
            {open ? "Fechar" : "Menu"}
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-black px-6 transition-opacity duration-500 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-6">
          {nav.links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`display text-4xl text-white transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={nav.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`label mt-6 inline-block w-fit border border-white px-6 py-4 text-white transition-all duration-500 ${
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: open ? "420ms" : "0ms" }}
          >
            {nav.cta.label}
          </a>
        </nav>
      </div>
    </>
  );
}
