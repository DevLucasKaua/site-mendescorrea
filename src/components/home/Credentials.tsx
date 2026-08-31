import Counter from "@/components/motion/Counter";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { home } from "@/lib/content";

export default function Credentials() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p className="label text-grey-600">{home.credentials.label}</p>
          </Reveal>
          <SplitReveal className="display text-4xl md:col-span-9 md:text-6xl">
            {home.credentials.title}
          </SplitReveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px bg-line-light sm:grid-cols-2 lg:grid-cols-4">
          {home.credentials.items.map((item, i) => {
            const inner = (
              <div className="flex h-full flex-col justify-between bg-black p-8 md:p-10">
                <Counter
                  value={item.value}
                  suffix={item.suffix}
                  className="display text-6xl md:text-7xl"
                />
                <p className="mt-8 text-sm leading-relaxed text-grey-400">
                  {item.caption}
                </p>
              </div>
            );
            return (
              <Reveal key={item.caption} delay={i * 0.1} className="h-full">
                {"href" in item && item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full transition-opacity hover:opacity-70"
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
