import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { href: "/collection?c=outerwear", label: "Outerwear" },
      { href: "/collection?c=knitwear", label: "Knitwear" },
      { href: "/collection?c=tailoring", label: "Tailoring" },
      { href: "/collection?c=leather", label: "Leather Goods" },
    ],
  },
  {
    title: "Maison",
    links: [
      { href: "/about", label: "Our Story" },
      { href: "/journal", label: "The Journal" },
      { href: "/contact", label: "Contact" },
      { href: "/customer-care", label: "Client Services" },
    ],
  },
  {
    title: "Care",
    links: [
      { href: "/customer-care#shipping", label: "Shipping & Returns" },
      { href: "/customer-care#product-care", label: "Product Care" },
      { href: "/customer-care#size-guide", label: "Size Guide" },
      { href: "/customer-care#faq", label: "FAQ" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-10 md:py-28">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_2fr]">
          {/* Newsletter */}
          <div className="max-w-md">
            <p className="eyebrow !text-mist">Newsletter</p>
            <h3 className="mt-5 font-display text-3xl font-light leading-tight md:text-4xl">
              Receive our private invitations &amp; new arrivals.
            </h3>
            <div className="mt-8">
              <NewsletterForm source="footer" />
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="eyebrow !text-mist">{col.title}</p>
                <ul className="mt-6 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="link-underline text-sm font-light text-paper/80"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Wordmark */}
        <div className="mt-20 border-t border-line-dark pt-10">
          <p
            className="font-display text-[18vw] font-light leading-[0.8] tracking-[0.1em] text-paper/95 md:text-[12vw]"
            style={{ letterSpacing: "0.08em" }}
          >
            RANGE
          </p>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 text-xs text-mist md:flex-row">
          <p>© {new Date().getFullYear()} RANGE. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="link-underline">
              Instagram
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="link-underline">
              Pinterest
            </a>
            <Link href="/contact" className="link-underline">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
