"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import AnnouncementBar from "./AnnouncementBar";

const NAV = [
  { href: "/collection", label: "Collection" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const { count, openCart } = useCart();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On the homepage the header floats over the dark hero until scrolled.
  const overHero = pathname === "/" && !scrolled;

  // Close the mobile menu on navigation.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <AnnouncementBar />
        <div
          className={`transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
            overHero
              ? "border-b border-transparent bg-transparent text-paper"
              : "border-b border-line bg-paper/85 text-ink backdrop-blur-md"
          }`}
        >
        <div
          className={`mx-auto flex max-w-[1600px] items-center justify-between px-6 transition-all duration-500 md:px-10 ${
            scrolled ? "py-4" : "py-6"
          }`}
        >
          {/* Left: desktop nav */}
          <nav className="hidden flex-1 items-center gap-9 lg:flex">
            {NAV.slice(0, 2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-underline text-xs uppercase tracking-[0.18em]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile: menu toggle */}
          <button
            className="flex flex-1 items-center lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span className="text-xs uppercase tracking-[0.18em]">Menu</span>
          </button>

          {/* Wordmark */}
          <Link
            href="/"
            className="font-display text-[1.7rem] font-light leading-none tracking-[0.42em] md:text-[2rem]"
            style={{ paddingLeft: "0.42em" }}
          >
            RANGE
          </Link>

          {/* Right: utilities */}
          <div className="flex flex-1 items-center justify-end gap-6 md:gap-8">
            {NAV.slice(2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-underline hidden text-xs uppercase tracking-[0.18em] lg:inline-block"
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={openCart}
              className="link-underline text-xs uppercase tracking-[0.18em]"
              aria-label="Open shopping bag"
            >
              Bag<span className="ml-1 tabular-nums">({count})</span>
            </button>
          </div>
        </div>
        </div>
      </header>

      {/* Mobile overlay menu */}
      <div
        className={`fixed inset-0 z-[55] flex flex-col bg-paper transition-all duration-500 lg:hidden ${
          menuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <span className="font-display text-2xl tracking-[0.42em]" style={{ paddingLeft: "0.42em" }}>
            RANGE
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-xs uppercase tracking-[0.18em]"
            aria-label="Close menu"
          >
            Close
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-2 px-6">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display text-5xl font-light"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="px-6 py-8">
          <button onClick={() => { setMenuOpen(false); openCart(); }} className="btn btn-ghost w-full">
            Shopping Bag ({count})
          </button>
        </div>
      </div>
    </>
  );
}
