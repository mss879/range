import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import Reveal from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact RANGE client services — we are here to help with any enquiry.",
  alternates: { canonical: "/contact" },
};

const DETAILS = [
  { label: "Client Services", value: "concierge@range.studio" },
  { label: "Press", value: "press@range.studio" },
  { label: "Telephone", value: "+39 02 0000 0000" },
  { label: "Atelier", value: "Via della Spiga, 20121 Milan, Italy" },
];

export default function ContactPage() {
  return (
    <div className="px-6 pb-28 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto max-w-[1300px]">
        <header className="border-b border-line pb-10">
          <Reveal variant="rise">
            <p className="eyebrow">Get in Touch</p>
          </Reveal>
          <Reveal variant="rise" delay={0.08}>
            <h1 className="mt-5 max-w-3xl font-display text-5xl font-light leading-tight md:text-7xl">
              We would love to hear from you.
            </h1>
          </Reveal>
        </header>

        <div className="grid gap-16 pt-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          {/* Details */}
          <div className="space-y-10">
            {DETAILS.map((d) => (
              <Reveal key={d.label} variant="rise">
                <div>
                  <p className="field-label">{d.label}</p>
                  <p className="mt-2 font-display text-xl">{d.value}</p>
                </div>
              </Reveal>
            ))}
            <Reveal variant="rise">
              <p className="max-w-xs text-sm font-light leading-relaxed text-stone">
                Our client services team is available Monday to Saturday, 9am –
                7pm CET. We aim to respond to every enquiry within one business day.
              </p>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal variant="rise" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
