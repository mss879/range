import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugins once (guarded for HMR / repeated imports).
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

/** Shared luxe easing to match the CSS tokens. */
export const LUXE_EASE = "power3.out";
