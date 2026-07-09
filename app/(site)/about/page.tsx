import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "Our Story",
  description: "The philosophy behind RANGE — fewer, finer things, made to last.",
  alternates: { canonical: "/about" },
};

const PILLARS = [
  {
    title: "Considered Design",
    body: "We design slowly. Each piece earns its place in the collection — nothing is seasonal for the sake of it.",
  },
  {
    title: "Honest Materials",
    body: "Virgin wool, grade-A cashmere, vegetable-tanned leather. We choose materials that age with grace.",
  },
  {
    title: "Made to Last",
    body: "Produced in limited runs by specialist ateliers, and cared for by us — for the life of the garment.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Intro */}
      <section className="mx-auto max-w-[1100px] px-6 py-24 text-center md:px-10 md:py-32">
        <Reveal variant="rise">
          <p className="eyebrow">Our Story</p>
        </Reveal>
        <Reveal variant="rise" delay={0.08}>
          <h1 className="mx-auto mt-8 max-w-4xl font-display text-4xl font-light leading-[1.2] md:text-6xl">
            RANGE was founded on a simple idea — that we should own{" "}
            <span className="italic">fewer, finer things.</span>
          </h1>
        </Reveal>
        <Reveal variant="rise" delay={0.16}>
          <p className="mx-auto mt-8 max-w-2xl text-base font-light leading-relaxed text-stone">
            In a world of excess, we choose restraint. A wardrobe of considered
            essentials — quietly luxurious, endlessly versatile, and built to be
            worn for a lifetime rather than a season.
          </p>
        </Reveal>
      </section>

      {/* Full-bleed image */}
      <Reveal variant="mask" className="relative h-[60vh] w-full md:h-[80vh]">
        <Image
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=85"
          alt="The RANGE campaign"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </Reveal>

      {/* Pillars */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-12 md:grid-cols-3 md:gap-16">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} variant="rise" delay={i * 0.1}>
              <div className="border-t border-line pt-8">
                <span className="font-display text-2xl text-bronze">0{i + 1}</span>
                <h2 className="mt-4 font-display text-2xl font-light">{p.title}</h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-stone">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Split */}
      <section className="grid items-stretch md:grid-cols-2">
        <div className="flex items-center bg-ink px-6 py-20 text-paper md:px-16 md:py-24">
          <div className="max-w-md">
            <Reveal variant="rise">
              <p className="eyebrow !text-mist">The Atelier</p>
            </Reveal>
            <Reveal variant="rise" delay={0.1}>
              <h2 className="mt-6 font-display text-4xl font-light leading-tight md:text-5xl">
                Craft, kept close.
              </h2>
            </Reveal>
            <Reveal variant="rise" delay={0.2}>
              <p className="mt-6 text-base font-light leading-relaxed text-paper/80">
                We partner with family-run ateliers across Italy, Portugal,
                Scotland and Nepal — makers who have devoted generations to a
                single craft. By working in small quantities, we keep quality
                uncompromised and our footprint considered.
              </p>
            </Reveal>
            <Reveal variant="rise" delay={0.3}>
              <Link href="/collection" className="btn btn-ghost mt-10 border-paper text-paper hover:bg-paper hover:text-ink">
                Shop the Collection
              </Link>
            </Reveal>
          </div>
        </div>
        <Reveal variant="mask" className="relative aspect-[4/5] md:aspect-auto">
          <Image
            src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1200&q=85"
            alt="Inside the RANGE atelier"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </Reveal>
      </section>
    </div>
  );
}
