"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, whatsappChannels } from "@/lib/content";
import { office } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [talkOpen, setTalkOpen] = useState(false);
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
            {/* Fale conosco: um WhatsApp por área */}
            <div
              className="relative"
              onMouseEnter={() => setTalkOpen(true)}
              onMouseLeave={() => setTalkOpen(false)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setTalkOpen(false);
              }}
            >
              <button
                type="button"
                aria-expanded={talkOpen}
                aria-haspopup="true"
                onClick={() => setTalkOpen((v) => !v)}
                className={`label border px-5 py-3 transition-colors duration-300 ${
                  light
                    ? "border-white text-white hover:bg-white hover:text-black"
                    : "border-black text-black hover:bg-black hover:text-white"
                }`}
              >
                {nav.cta.label}
              </button>
              <div
                className={`absolute right-0 top-full pt-3 transition-all duration-300 ${
                  talkOpen
                    ? "visible translate-y-0 opacity-100"
                    : "invisible -translate-y-1 opacity-0"
                }`}
              >
                <ul className="w-80 divide-y divide-line border hairline bg-white text-black shadow-sm">
                  {whatsappChannels.map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-5 py-4 transition-colors duration-300 hover:bg-grey-100"
                      >
                        <span className="label block text-grey-600">{c.label}</span>
                        <span className="display mt-1 block text-xl">{c.phone}</span>
                        <span className="mt-1 block text-xs text-grey-600">
                          {c.person} · WhatsApp
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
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
          <div
            className={`mt-6 transition-all duration-500 ${
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: open ? "420ms" : "0ms" }}
          >
            <p className="label text-grey-600">{nav.cta.label}</p>
            <ul className="mt-4 flex flex-col gap-3">
              {whatsappChannels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-baseline justify-between gap-4 border border-line-light px-5 py-3 text-white"
                  >
                    <span className="label text-grey-400">{c.label}</span>
                    <span className="text-sm">{c.phone}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </>
  );
}
