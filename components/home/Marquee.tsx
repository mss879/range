const ITEMS = [
  "Considered Craftsmanship",
  "Complimentary Worldwide Shipping",
  "Made to Last",
  "Responsibly Sourced Materials",
  "The Curated Edit",
];

export default function Marquee() {
  const line = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden border-y border-line bg-paper py-4">
      <div className="marquee-track">
        {line.map((item, i) => (
          <span key={i} className="mx-8 inline-flex items-center gap-8 text-xs uppercase tracking-[0.22em] text-stone">
            {item}
            <span className="text-bronze">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
