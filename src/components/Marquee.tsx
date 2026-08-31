type Props = {
  items: readonly string[];
  className?: string;
};

export default function Marquee({ items, className }: Props) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden border-y hairline py-6 ${className ?? ""}`}>
      <div className="marquee-track flex w-max items-center">
        {row.map((item, i) => (
          <span key={i} className="display flex items-center text-2xl md:text-4xl">
            <span className="px-6">{item}</span>
            <span aria-hidden className="text-grey-400">
              ·
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
