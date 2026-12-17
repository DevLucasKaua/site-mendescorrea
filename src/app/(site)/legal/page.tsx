import type { Metadata } from "next";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { lawyers, office } from "@/lib/site";

export const metadata: Metadata = {
  title: "Informações legais",
  description:
    "Informações legais e institucionais da HBM Advogados: razão social, CNPJ, registros na OAB e aviso legal.",
  alternates: { canonical: "/legal" },
};

export default function LegalPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-40 md:px-10 md:pb-36 md:pt-56">
      <SplitReveal as="h1" className="display max-w-3xl text-5xl md:text-7xl">
        Informações legais
      </SplitReveal>

      <Reveal delay={0.15} className="mt-16 max-w-2xl space-y-10">
        <div>
          <p className="label text-grey-600">Razão social</p>
          <p className="mt-3 text-sm leading-relaxed">{office.legalEntity}</p>
          <p className="mt-1 text-sm leading-relaxed">CNPJ {office.cnpj}</p>
        </div>

        <div>
          <p className="label text-grey-600">Registros profissionais</p>
          <p className="mt-3 text-sm leading-relaxed">
            {lawyers.tiago.name}, {lawyers.tiago.oab}
          </p>
          <p className="mt-1 text-sm leading-relaxed">
            {lawyers.luiz.name}, {lawyers.luiz.oab}
          </p>
          <p className="mt-1 text-sm leading-relaxed">
            {lawyers.silsi.name}, {lawyers.silsi.oab}
          </p>
        </div>

        <div>
          <p className="label text-grey-600">Endereço</p>
          <p className="mt-3 text-sm leading-relaxed">{office.address}</p>
        </div>

        <div>
          <p className="label text-grey-600">Aviso legal</p>
          <p className="mt-3 text-sm leading-relaxed text-grey-600">
            {office.legalNotice}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-grey-600">
            O conteúdo deste site tem caráter meramente informativo e não
            constitui aconselhamento jurídico. Cada caso possui
            particularidades que exigem análise individual por profissional
            habilitado.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
