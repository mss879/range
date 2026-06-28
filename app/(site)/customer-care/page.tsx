import type { Metadata } from "next";
import Link from "next/link";
import Accordion from "@/components/ui/Accordion";
import Reveal from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "Customer Care",
  description: "Shipping, returns, product care, sizing and frequently asked questions.",
  alternates: { canonical: "/customer-care" },
};

const SIZE_GUIDE = [
  { size: "XS", chest: "86–89", waist: "71–74" },
  { size: "S", chest: "90–94", waist: "75–79" },
  { size: "M", chest: "95–99", waist: "80–84" },
  { size: "L", chest: "100–104", waist: "85–89" },
  { size: "XL", chest: "105–110", waist: "90–95" },
];

const FAQS = [
  {
    q: "Do you offer made-to-order pieces?",
    a: "Selected styles can be made to order. Contact our client services team and we will be delighted to assist.",
  },
  {
    q: "How should I store my garments?",
    a: "Fold knitwear rather than hanging it, and store tailoring on shaped hangers in a breathable garment bag.",
  },
  {
    q: "Can I amend or cancel my order?",
    a: "Orders can be amended within 2 hours of placement. Please contact us as soon as possible and we will do our best to help.",
  },
];

export default function CustomerCarePage() {
  return (
    <div className="px-6 pb-28 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto max-w-[900px]">
        <header className="border-b border-line pb-10 text-center">
          <Reveal variant="rise">
            <p className="eyebrow">Client Services</p>
          </Reveal>
          <Reveal variant="rise" delay={0.08}>
            <h1 className="mt-5 font-display text-5xl font-light md:text-7xl">Customer Care</h1>
          </Reveal>
          <Reveal variant="rise" delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-sm font-light leading-relaxed text-stone">
              Everything you need to know about shopping with RANGE. For anything
              else, our team is always close at hand.
            </p>
          </Reveal>
        </header>

        <div className="mt-6">
          <Accordion id="shipping" title="Shipping & Delivery" open>
            <div className="space-y-3">
              <p>
                We offer <span className="text-ink">complimentary shipping worldwide</span> on
                every order. Pieces are dispatched from our atelier within 2–3
                business days.
              </p>
              <ul className="space-y-1.5">
                <li>— Europe: 2–4 business days</li>
                <li>— United Kingdom &amp; US: 3–6 business days</li>
                <li>— Rest of world: 5–9 business days</li>
              </ul>
              <p>You will receive tracking details by email as soon as your order ships.</p>
            </div>
          </Accordion>

          <Accordion id="returns" title="Returns & Exchanges">
            <div className="space-y-3">
              <p>
                We accept returns and exchanges within <span className="text-ink">30 days</span> of
                delivery, on unworn items in their original condition with tags attached.
              </p>
              <p>
                To begin a return, contact{" "}
                <Link href="/contact" className="link-underline text-ink">
                  client services
                </Link>{" "}
                with your order reference. Refunds are issued to the original
                payment method once your return is received and inspected.
              </p>
            </div>
          </Accordion>

          <Accordion id="product-care" title="Product Care">
            <div className="space-y-3">
              <p>
                Fine materials reward considered care. Always follow the care
                instructions on each garment&apos;s label.
              </p>
              <ul className="space-y-1.5">
                <li>— Cashmere &amp; knitwear: hand wash cool, dry flat, fold to store.</li>
                <li>— Tailoring &amp; wool: dry clean sparingly; steam between wears.</li>
                <li>— Leather: keep dry, condition occasionally, store in the dust bag.</li>
              </ul>
            </div>
          </Accordion>

          <Accordion id="size-guide" title="Size Guide">
            <div className="space-y-4">
              <p>Measurements in centimetres. If you are between sizes, we recommend sizing up.</p>
              <div className="overflow-x-auto">
                <table className="w-full border-t border-line text-left text-sm text-ink">
                  <thead>
                    <tr className="border-b border-line text-xs uppercase tracking-[0.12em] text-stone">
                      <th className="py-3 pr-4 font-normal">Size</th>
                      <th className="py-3 pr-4 font-normal">Chest</th>
                      <th className="py-3 font-normal">Waist</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_GUIDE.map((row) => (
                      <tr key={row.size} className="border-b border-line last:border-0">
                        <td className="py-3 pr-4">{row.size}</td>
                        <td className="py-3 pr-4">{row.chest}</td>
                        <td className="py-3">{row.waist}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Accordion>

          <Accordion id="faq" title="Frequently Asked">
            <div className="space-y-5">
              {FAQS.map((faq) => (
                <div key={faq.q}>
                  <p className="text-ink">{faq.q}</p>
                  <p className="mt-1">{faq.a}</p>
                </div>
              ))}
            </div>
          </Accordion>
        </div>

        <div className="mt-16 border border-line bg-cloud px-8 py-12 text-center">
          <h2 className="font-display text-3xl font-light">Still have a question?</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-stone">
            Our client services team is available Monday to Saturday, 9am–7pm CET.
          </p>
          <Link href="/contact" className="btn btn-solid mt-7">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
