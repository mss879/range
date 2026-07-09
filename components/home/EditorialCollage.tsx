"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import Parallax from "@/components/animations/Parallax";
import Reveal from "@/components/animations/Reveal";

/**
 * Tan editorial collage, per the client reference: overlapping imagery
 * drifting at different parallax speeds, oversized serif overlay text,
 * thin line-art squiggles drawn in by scroll, and a floating white card.
 */
export default function EditorialCollage() {
  const root = useRef<HTMLElement>(null);

  // Draw the squiggle strokes with the scroll position.
  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const paths = el.querySelectorAll<SVGPathElement>(".squiggle path");
      if (reduce) {
        gsap.set(paths, { strokeDashoffset: 0 });
        return;
      }
      paths.forEach((path) => {
        gsap.fromTo(
          path,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: path.closest("svg"),
              start: "top 95%",
              end: "top 30%",
              scrub: 1,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-sand">
      {/* ── Line-art squiggles ── */}
      <svg
        className="squiggle pointer-events-none absolute -left-16 top-10 h-72 w-[28rem] text-ink/40 md:top-24"
        viewBox="0 0 440 280"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-20 240 C 60 120, 150 260, 210 150 S 330 30, 300 120 S 380 250, 460 180"
          stroke="currentColor"
          strokeWidth="1.4"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
        />
      </svg>
      <svg
        className="squiggle pointer-events-none absolute -right-20 bottom-16 h-80 w-[30rem] text-ink/40"
        viewBox="0 0 480 320"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 60 C 140 180, 90 300, 220 240 S 320 80, 380 160 S 430 300, 520 240"
          stroke="currentColor"
          strokeWidth="1.4"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
        />
      </svg>

      <div className="relative mx-auto max-w-[1500px] px-6 py-24 md:px-10 md:py-32">
        {/* ── Upper: portrait + heading + intro ── */}
        <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-12">
          <div className="md:col-span-6 md:col-start-1">
            <Parallax speed={-0.12}>
              <Reveal variant="mask" className="relative aspect-[4/5] overflow-hidden bg-sand-deep">
                <Image
                  src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80"
                  alt="Editorial portrait — RANGE tailoring in motion"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </Reveal>
            </Parallax>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <Reveal variant="rise" as="h2" className="section-title text-4xl leading-[1.06] text-black md:text-[clamp(2.5rem,4vw,3.75rem)]">
              <span className="block">Dressing</span>
              <span className="block">Intentional</span>
              <span className="block">Lives</span>
            </Reveal>
            <Reveal variant="rise" delay={0.1}>
              <p className="mt-8 max-w-md text-sm font-light leading-relaxed text-ink/80 md:text-base">
                RANGE curates enduring wardrobes for those who dress with
                intention. Each season we edit — never expand — a collection of
                tailoring, knitwear and leather goods, made in small European
                ateliers and chosen to be worn for decades, not seasons.
              </p>
            </Reveal>
            <Reveal variant="rise" delay={0.2}>
              <Link
                href="/about"
                className="link-underline mt-8 inline-block text-xs uppercase tracking-[0.18em]"
              >
                The House Philosophy
              </Link>
            </Reveal>
          </div>
        </div>

        {/* ── Lower: a composed trio — image · edit card · image ── */}
        <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-3 md:items-stretch md:gap-8">
          <Reveal variant="mask" className="relative aspect-[4/5] overflow-hidden bg-sand-deep">
            <Image
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1000&q=80"
              alt="Garments in the RANGE atelier"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal variant="rise" className="flex">
            <div className="flex w-full flex-col items-center justify-center bg-cloud px-8 py-14 text-center md:px-10">
              <h3 className="section-title text-3xl md:text-4xl">
                <span className="block">The Curated</span>
                <span className="block">Edit</span>
              </h3>
              <p className="mx-auto mt-5 max-w-[16rem] text-xs font-light italic leading-relaxed text-stone">
                &ldquo;Fewer, finer things — tailoring and knitwear for the
                modern wardrobe.&rdquo;
              </p>
              <Link
                href="/collection"
                className="link-underline mt-8 inline-block text-[0.68rem] uppercase tracking-[0.2em]"
              >
                Explore the Collection
              </Link>
            </div>
          </Reveal>

          <Reveal variant="mask" className="relative aspect-[4/5] overflow-hidden bg-sand-deep">
            <Image
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80"
              alt="Considered knitwear, ready to wear"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
