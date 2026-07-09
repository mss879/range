"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

interface ParallaxProps {
  children: ReactNode;
  /**
   * Drift strength, roughly -1…1. Positive drifts up as you scroll
   * (foreground feel); negative drifts down (background feel).
   */
  speed?: number;
  /**
   * Bleed mode for `fill` images: the inner wrapper over-extends
   * vertically by 12% inside an overflow-hidden outer, so the drift
   * never exposes gaps. Use for full-bleed section backgrounds.
   */
  bleed?: boolean;
  className?: string;
}

/**
 * Scroll-scrubbed parallax drift. Transform-only (GPU-composited),
 * linked to scroll with `scrub`, disabled under prefers-reduced-motion.
 */
export default function Parallax({
  children,
  speed = 0.15,
  bleed = false,
  className,
}: ParallaxProps) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outerEl = outer.current;
    const innerEl = inner.current;
    if (!outerEl || !innerEl) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const travel = (bleed ? 8 : 14) * speed * 2;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerEl,
        { yPercent: travel },
        {
          yPercent: -travel,
          ease: "none",
          scrollTrigger: {
            trigger: outerEl,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, outer);

    return () => ctx.revert();
  }, [speed, bleed]);

  return (
    <div ref={outer} className={className}>
      <div
        ref={inner}
        className={bleed ? "absolute inset-x-0 inset-y-[-12%]" : "will-change-transform"}
        style={bleed ? { willChange: "transform" } : undefined}
      >
        {children}
      </div>
    </div>
  );
}
