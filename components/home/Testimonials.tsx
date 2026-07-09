"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import Reveal from "@/components/animations/Reveal";

const QUOTES = [
  {
    quote:
      "Every piece I own from RANGE feels considered — the cut, the cloth, the way it settles after a year of wear. It is the only label I no longer second-guess.",
    name: "Amelia H.",
    title: "Client since 2024",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
  {
    quote:
      "The coat arrived in packaging more careful than most jewellers use. Two winters on, it looks better than the day it came.",
    name: "Jonathan R.",
    title: "Client since 2025",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    quote:
      "RANGE understands restraint. Nothing shouts, everything fits, and their client service treats a repair like a commission.",
    name: "Sofia L.",
    title: "Client since 2024",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
  },
];

/** "Client Love" testimonial carousel, per the client reference. */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const animating = useRef(false);

  const go = useCallback((dir: 1 | -1) => {
    if (animating.current) return;
    const el = panel.current;
    const next = (i: number) => (i + dir + QUOTES.length) % QUOTES.length;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduce) {
      setIndex(next);
      return;
    }

    animating.current = true;
    gsap.to(el, {
      autoAlpha: 0,
      x: dir * -24,
      duration: 0.35,
      ease: "power2.in",
      onComplete: () => {
        setIndex(next);
        gsap.fromTo(
          el,
          { autoAlpha: 0, x: dir * 24 },
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.55,
            ease: "power3.out",
            onComplete: () => {
              animating.current = false;
            },
          }
        );
      },
    });
  }, []);

  const active = QUOTES[index];

  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-32">
        <Reveal variant="rise" as="h2" className="section-title text-center text-3xl md:text-4xl">
          Client Love
        </Reveal>

        <Reveal variant="rise" delay={0.1}>
          <div className="mt-14 flex items-center gap-6 md:gap-12">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 shrink-0 items-center justify-center text-ink/60 transition-colors duration-300 hover:text-ink"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-6 w-6">
                <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div
              ref={panel}
              aria-live="polite"
              className="grid flex-1 items-center gap-8 md:grid-cols-[auto_1fr] md:gap-14"
            >
              <div className="relative mx-auto h-28 w-28 shrink-0 overflow-hidden rounded-full bg-sand-deep md:h-36 md:w-36">
                <Image
                  src={active.img}
                  alt={`Portrait of ${active.name}`}
                  fill
                  sizes="144px"
                  className="object-cover grayscale"
                />
              </div>
              <div className="text-center md:text-left">
                <p className="font-display text-xl font-light italic leading-[1.4] text-ink/90 md:text-2xl">
                  &ldquo;{active.quote}&rdquo;
                </p>
                <p className="mt-6 text-xs uppercase tracking-[0.2em] text-ink/70">
                  {active.name}
                  <span className="ml-3 normal-case tracking-normal text-stone">— {active.title}</span>
                </p>
              </div>
            </div>

            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 shrink-0 items-center justify-center text-ink/60 transition-colors duration-300 hover:text-ink"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-6 w-6">
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </Reveal>

        {/* Dot pagination */}
        <div className="mt-12 flex justify-center gap-3">
          {QUOTES.map((q, i) => (
            <button
              key={q.name}
              onClick={() => {
                if (i !== index) go(i > index ? 1 : -1);
              }}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === index}
              className="flex h-6 w-6 items-center justify-center"
            >
              <span
                className={`block h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "scale-125 bg-ink" : "bg-ink/30"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
