import { Counter } from "@/components/lp/motion/Counter";
import { Reveal } from "@/components/lp/motion/Reveal";

export type StatItem = {
  value: number;
  suffix?: string;
  label: string;
};

type StatsProps = {
  items: StatItem[];
};

/** Light band with big serif numbers (NOELA 100+ / 18 / 75 / 120+). */
export function Stats({ items }: StatsProps) {
  const desktopCols = items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4";
  const hasLoneLastItem = items.length % 2 === 1;

  return (
    <section className="bg-paper-soft pb-20 md:pb-28">
      <div
        className={`mx-auto grid max-w-5xl grid-cols-2 gap-y-12 px-5 md:px-8 ${desktopCols}`}
      >
        {items.map((item, index) => (
          <Reveal
            key={item.label}
            delay={0.1 * index}
            className={`text-center ${
              hasLoneLastItem && index === items.length - 1
                ? "col-span-2 md:col-span-1"
                : ""
            }`}
          >
            <div className="font-display text-5xl text-ink md:text-6xl">
              <Counter to={item.value} suffix={item.suffix ?? ""} />
            </div>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-charcoal">
              {item.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
