"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rootEl = root.current;
    if (!rootEl) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      gsap.set("[data-hero]", { autoAlpha: 1 });

      if (reduce) {
        gsap.set(".hero-line, .hero-fade", { autoAlpha: 1, yPercent: 0, y: 0 });
        return;
      }

      // Entrance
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

      // Scroll parallax: the video drifts slower than the page while the
      // content lifts away and fades — both scrubbed to the scroll position.
      gsap.to(".hero-media", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: rootEl,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".hero-content", {
        yPercent: -14,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
          trigger: rootEl,
          start: "top top",
          end: "75% top",
          scrub: true,
        },
      });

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
    <section ref={root} className="hero-root relative h-dvh w-full overflow-hidden bg-ink">
      {/* Background video */}
      <div data-hero className="hero-media absolute inset-0 invisible">
        <video
          src="/Model_wearing_monochrome_outfit_202606282137.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="hero-img absolute inset-x-0 top-[-9%] h-[118%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/25 to-ink/55" />
      </div>

      {/* Content — centered editorial treatment, per the reference */}
      <div className="hero-content relative z-10 mx-auto flex h-full max-w-[1200px] flex-col items-center justify-center px-6 text-center text-cloud md:px-10">
        <p data-hero className="hero-eyebrow eyebrow invisible !text-cloud/85">
          Autumn — Winter MMXXVI
        </p>

        <h1 className="mt-8">
          <span className="block overflow-hidden">
            <span className="hero-line display-hero block text-[13vw] md:text-[7.5vw]">
              Defined by
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line display-hero block text-[13vw] md:text-[7.5vw]">
              Restraint
            </span>
          </span>
        </h1>

        <p
          data-hero
          className="hero-fade invisible mt-8 max-w-md text-sm font-light tracking-[0.04em] text-cloud/90 md:text-base"
        >
          Refined tailoring, knitwear &amp; leather goods for the modern wardrobe
        </p>

        <Link data-hero href="/collection" className="hero-fade btn btn-white invisible mt-10">
          Discover the Collection
        </Link>
      </div>

      {/* Scroll cue */}
      <div
        data-hero
        className="hero-fade invisible absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-cloud md:flex"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.3em]">Scroll</span>
        <span className="hero-cue-line block h-12 w-px bg-cloud/60" />
      </div>
    </section>
  );
}
