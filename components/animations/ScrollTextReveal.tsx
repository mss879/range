"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface ScrollTextRevealProps {
  text: string;
  className?: string;
}

export default function ScrollTextReveal({ text, className }: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set(el.querySelectorAll(".reveal-word"), { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll(".reveal-word");
      if (words.length === 0) return;

      gsap.fromTo(
        words,
        { opacity: 0.12, y: 10 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.03,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 70%",
            end: "bottom 45%",
            scrub: 1.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const segments = text.split("*");

  return (
    <h2 ref={containerRef} className={className}>
      {segments.map((segment, segIdx) => {
        const isItalic = segIdx % 2 === 1;
        const words = segment.split(" ").filter((w) => w !== "");
        return words.map((word, wordIdx) => (
          <span
            key={`${segIdx}-${wordIdx}`}
            className={`reveal-word inline-block mr-[0.25em] ${
              isItalic ? "italic font-display font-light" : ""
            }`}
            style={{ willChange: "transform, opacity" }}
          >
            {word}
          </span>
        ));
      })}
    </h2>
  );
}
