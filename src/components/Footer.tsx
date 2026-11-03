import Image from "next/image";
import Link from "next/link";
import { nav } from "@/lib/content";
import {
  isExternal,
  lawyers,
  office,
  practiceAreas,
  socialProof,
} from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Image
              src="/images/logo-hbm.png"
              alt={office.nameShort}
              width={153}
              height={30}
              className="h-7 w-auto brightness-0 invert"
            />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-grey-400">
              {office.nameFull}. Advocacia desde {office.foundedYear}, com
              atendimento 100% online e atuação em todo o Brasil.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="label text-grey-600">Navegação</p>
            <ul className="mt-5 space-y-3 text-sm">
              {nav.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-opacity hover:opacity-60">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="label text-grey-600">Áreas</p>
            <ul className="mt-5 space-y-3 text-sm">
              {practiceAreas.map((a) => (
                <li key={a.slug}>
                  <a
                    href={a.url}
                    {...(isExternal(a.url)
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="transition-opacity hover:opacity-60"
                  >
                    {a.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="label text-grey-600">Contato</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                {lawyers.tiago.shortName} · {lawyers.tiago.phoneDisplay}
              </li>
              <li>
                {lawyers.luiz.shortName} · {lawyers.luiz.phoneDisplay}
              </li>
              <li>
                Trânsito: {lawyers.silsi.shortName} ·{" "}
                {lawyers.silsi.phoneDisplay}
              </li>
              <li>
                <a
                  href={`mailto:${office.email}`}
                  className="transition-opacity hover:opacity-60"
                >
                  {office.email}
                </a>
              </li>
              <li>
                <a
                  href={office.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-60"
                >
                  Instagram {office.instagram}
                </a>
              </li>
              <li>
                <a
                  href={socialProof.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-60"
                >
                  Avaliações no Google
                </a>
              </li>
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-grey-400">
              {office.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-line-light pt-8">
          <p className="text-xs leading-relaxed text-grey-600">
            {office.legalEntity} · CNPJ {office.cnpj} ·{" "}
            {lawyers.tiago.name}, {lawyers.tiago.oab} ·{" "}
            {lawyers.luiz.name}, {lawyers.luiz.oab} ·{" "}
            {lawyers.silsi.name}, {lawyers.silsi.oab}
          </p>
          <p className="mt-3 max-w-3xl text-xs leading-relaxed text-grey-600">
            {office.legalNotice}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-grey-600">
            <span>
              © {new Date().getFullYear()} {office.nameShort}. Todos os direitos
              reservados.
            </span>
            <Link href="/legal" className="transition-opacity hover:opacity-60">
              Informações legais
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
