import Reveal from "@/components/animations/Reveal";

const ICONS: Record<string, React.ReactNode> = {
  shipping: (
    <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7zM7.5 18.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM17.5 18.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
  ),
  returns: (
    <path d="M4 9a8 8 0 1 1-1.5 5M4 4v5h5" />
  ),
  packaging: (
    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9" />
  ),
  care: (
    <path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z" />
  ),
};

const ITEMS = [
  { icon: "shipping", title: "Complimentary Shipping", body: "On every order, worldwide." },
  { icon: "returns", title: "Easy 30-Day Returns", body: "Returns and exchanges, made simple." },
  { icon: "packaging", title: "Signature Packaging", body: "Each piece, beautifully presented." },
  { icon: "care", title: "Lifetime Care", body: "We care for your garment for life." },
];

export default function ServiceHighlights() {
  return (
    <section className="border-y border-line">
      <div className="mx-auto grid max-w-[1600px] grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
        {ITEMS.map((item, i) => (
          <Reveal key={item.title} variant="rise" delay={(i % 4) * 0.08} className="border-line [&:nth-child(odd)]:border-r lg:[&]:border-r-0">
            <div className="flex flex-col items-center px-6 py-14 text-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-8 w-8 text-bronze"
              >
                {ICONS[item.icon]}
              </svg>
              <h3 className="mt-5 text-xs uppercase tracking-[0.18em]">{item.title}</h3>
              <p className="mt-2 max-w-[12rem] text-sm font-light text-stone">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
