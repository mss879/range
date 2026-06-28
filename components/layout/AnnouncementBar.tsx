"use client";

import { useEffect, useState } from "react";

const MESSAGES = [
  "Complimentary worldwide shipping",
  "Crafted to last a lifetime",
  "Easy 30-day returns",
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % MESSAGES.length), 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative h-9 overflow-hidden bg-wine text-paper">
      <div className="mx-auto flex h-full max-w-[1600px] items-center justify-center px-6">
        {MESSAGES.map((msg, i) => (
          <span
            key={i}
            className={`absolute whitespace-nowrap text-center text-[0.58rem] uppercase tracking-[0.14em] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[0.62rem] sm:tracking-[0.22em] ${
              i === index ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
            }`}
          >
            {msg}
          </span>
        ))}
      </div>
    </div>
  );
}
