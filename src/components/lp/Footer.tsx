import Image from "next/image";
import { office } from "@/lib/site";

type FooterProps = {
  lawyerLine: string;
  phoneDisplay: string;
  whatsappHref: string;
};

export function Footer({ lawyerLine, phoneDisplay, whatsappHref }: FooterProps) {
  return (
    <footer className="bg-ink-deep text-paper/70">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Image
              src="/images/logo-hbm.png"
              alt="HBM Advogados"
              width={153}
              height={30}
              className="h-8 w-auto brightness-0 invert opacity-90"
            />
            <p className="mt-4 text-sm leading-relaxed">{office.nameFull}</p>
            <p className="mt-2 text-sm">{lawyerLine}</p>
          </div>

          <div>
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
              Contato
            </h2>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-paper"
                >
                  WhatsApp: {phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${office.email}`}
                  className="transition-colors hover:text-paper"
                >
                  {office.email}
                </a>
              </li>
              <li>
                <a
                  href={office.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-paper"
                >
                  Instagram: {office.instagram}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
              Endereço
            </h2>
            <p className="mt-4 text-sm leading-relaxed">{office.address}</p>
          </div>
        </div>

        <div className="mt-12 border-t border-paper/15 pt-8 text-xs leading-relaxed text-paper/50">
          <p>
            {office.legalEntity}, CNPJ {office.cnpj}.
          </p>
          <p className="mt-2">{office.legalNotice}</p>
          <p className="mt-2">
            © {new Date().getFullYear()} {office.nameShort}. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
