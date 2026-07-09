/**
 * Tan service bar, per the client's "Aurora" reference: a quiet strip of
 * three service pillars sitting directly beneath the hero. Static, instantly
 * legible (utility copy shouldn't fade in), and edited from one array.
 */
const BENEFITS = [
  "New pieces added every week",
  "Complimentary shipping over $150",
  "Worldwide shipping over $250",
];

export default function BenefitsBar() {
  return (
    <section aria-label="Service highlights" className="border-y border-line bg-sand text-ink">
      <ul className="mx-auto grid max-w-[1600px] grid-cols-1 divide-y divide-ink/12 px-6 text-center md:grid-cols-3 md:divide-x md:divide-y-0 md:px-10">
        {BENEFITS.map((benefit) => (
          <li
            key={benefit}
            className="py-4 text-[0.62rem] uppercase tracking-[0.22em] text-ink/75 md:py-5 md:text-[0.68rem]"
          >
            {benefit}
          </li>
        ))}
      </ul>
    </section>
  );
}
