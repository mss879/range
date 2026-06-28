"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap, ScrollTrigger, LUXE_EASE } from "@/lib/gsap";

type Variant = "rise" | "fade" | "mask" | "line";

interface RevealProps {
  children: ReactNode;
  /** Animation style. */
  variant?: Variant;
  /** Delay in seconds. */
  delay?: number;
  /** Stagger children that carry the `data-stagger` attribute. */
  stagger?: number;
  className?: string;
  as?: ElementType;
  /** Start position for ScrollTrigger. */
  start?: string;
  /** Play once (default) or replay on scroll back. */
  once?: boolean;
}

/**
 * Scroll-triggered reveal. Subtle by design — small distances, long
 * eases. Honours prefers-reduced-motion via CSS (elements simply show).
 */
export default function Reveal({
  children,
  variant = "rise",
  delay = 0,
  stagger = 0,
  className,
  as: Tag = "div",
  start = "top 85%",
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set(el, { autoAlpha: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const targets = stagger
        ? (gsap.utils.toArray<HTMLElement>("[data-stagger]", el) ?? [])
        : [el];

      const fromVars: gsap.TweenVars = { autoAlpha: 0 };
      const toVars: gsap.TweenVars = {
        autoAlpha: 1,
        duration: 1.1,
        delay,
        ease: LUXE_EASE,
        stagger: stagger || undefined,
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: once ? "play none none none" : "play none none reverse",
        },
      };

      if (variant === "rise") {
        fromVars.y = 34;
        toVars.y = 0;
      } else if (variant === "mask") {
        fromVars.clipPath = "inset(100% 0 0 0)";
        toVars.clipPath = "inset(0% 0 0 0)";
        fromVars.autoAlpha = 1;
        toVars.duration = 1.3;
      } else if (variant === "line") {
        fromVars.scaleX = 0;
        toVars.scaleX = 1;
        fromVars.autoAlpha = 1;
        gsap.set(targets, { transformOrigin: "left center" });
      }

      gsap.fromTo(targets, fromVars, toVars);
    }, ref);

    return () => ctx.revert();
  }, [variant, delay, stagger, start, once]);

  return (
    <Tag ref={ref} className={className} data-anim>
      {children}
    </Tag>
  );
}
