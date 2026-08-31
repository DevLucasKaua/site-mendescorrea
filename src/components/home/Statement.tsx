import SplitReveal from "@/components/motion/SplitReveal";
import Reveal from "@/components/motion/Reveal";

/** Faixa de declaração institucional, no espírito da seção de filosofia da referência. */
export default function Statement() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <SplitReveal
          as="p"
          className="display mx-auto max-w-4xl text-center text-3xl leading-tight md:text-5xl"
        >
          Solucionamos conflitos de maneira técnica e eficiente, sempre com
          respeito aos interesses de nossos clientes.
        </SplitReveal>
        <Reveal delay={0.2}>
          <p className="label mt-10 text-center text-grey-600">
            Henrique Barbosa &amp; Mendes Advogados Associados
          </p>
        </Reveal>
      </div>
    </section>
  );
}
