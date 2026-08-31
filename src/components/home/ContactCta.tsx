import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import { contact, home } from "@/lib/content";
import { office } from "@/lib/site";

export default function ContactCta() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-3">
          <p className="label text-grey-600">{home.contact.label}</p>
        </Reveal>
        <div className="md:col-span-9">
          <SplitReveal className="display max-w-3xl text-4xl md:text-6xl">
            {home.contact.title}
          </SplitReveal>

          <div className="mt-14 divide-y divide-line border-y hairline">
            {contact.channels.map((c) => (
              <Reveal key={c.label}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-wrap items-baseline justify-between gap-2 py-6 transition-opacity hover:opacity-60"
                >
                  <span className="label text-grey-600">{c.label}</span>
                  <span className="display text-xl md:text-2xl">{c.detail}</span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-10 max-w-md text-sm leading-relaxed text-grey-600">
              {office.addressLines.join(", ")}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
