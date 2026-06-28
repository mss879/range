"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      gsap.set("[data-hero]", { autoAlpha: 1 });

      if (reduce) {
        gsap.set(".hero-line, .hero-fade", { autoAlpha: 1, yPercent: 0, y: 0 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-img",
        { scale: 1.14, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 1.8, ease: "power2.out" }
      )
        .fromTo(
          ".hero-eyebrow",
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 1 },
          "-=1.1"
        )
        .fromTo(
          ".hero-line",
          { yPercent: 115 },
          { yPercent: 0, duration: 1.2, stagger: 0.12 },
          "-=0.8"
        )
        .fromTo(
          ".hero-fade",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 1, stagger: 0.14 },
          "-=0.6"
        );

      // gentle, infinite scroll-cue bob
      gsap.to(".hero-cue-line", {
        scaleY: 0.4,
        transformOrigin: "bottom",
        repeat: -1,
        yoyo: true,
        duration: 1.4,
        ease: "power1.inOut",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-dvh w-full overflow-hidden bg-ink">
      {/* Background video */}
      <div data-hero className="absolute inset-0 invisible">
        <video
          src="/Model_wearing_monochrome_outfit_202606282137.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="hero-img absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/15 to-ink/65" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-24 text-paper md:px-10 md:pb-28">
        <p data-hero className="hero-eyebrow eyebrow invisible !text-paper/80">
          Autumn — Winter MMXXVI
        </p>

        <h1 className="mt-6 max-w-5xl">
          <span className="block overflow-hidden">
            <span className="hero-line display-hero block text-[16vw] leading-[0.9] md:text-[8.5vw]">
              Defined by
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line display-hero block text-[16vw] italic leading-[0.9] md:text-[8.5vw]">
              restraint.
            </span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <p data-hero className="hero-fade invisible max-w-md text-base font-light text-paper/85">
            A curated edit of timeless pieces — refined tailoring, knitwear and
            leather goods, made to move through life with you.
          </p>
          <Link
            data-hero
            href="/collection"
            className="hero-fade btn btn-ghost invisible border-paper text-paper hover:bg-paper hover:text-ink"
          >
            Discover the Collection
          </Link>
        </div>
      </div>

      {/* Scroll cue */}
      <div data-hero className="hero-fade invisible absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-paper md:flex">
        <span className="text-[0.6rem] uppercase tracking-[0.3em]">Scroll</span>
        <span className="hero-cue-line block h-12 w-px bg-paper/60" />
      </div>
    </section>
  );
}
