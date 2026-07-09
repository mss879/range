"use client";

import { useState } from "react";

export default function Accordion({
  title,
  children,
  open = false,
  id,
}: {
  title: string;
  children: React.ReactNode;
  open?: boolean;
  id?: string;
}) {
  const [isOpen, setOpen] = useState(open);
  return (
    <div id={id} className="scroll-mt-32 border-b border-line">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-7 text-left"
      >
        <span className="font-display text-2xl font-light md:text-3xl">{title}</span>
        <span className="text-2xl font-light text-bronze">{isOpen ? "−" : "+"}</span>
      </button>
      <div
        className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "grid-rows-[1fr] pb-8 opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden text-sm font-light leading-relaxed text-stone">
          {children}
        </div>
      </div>
    </div>
  );
}
