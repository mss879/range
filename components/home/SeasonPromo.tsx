import Image from "next/image";
import Link from "next/link";
import Parallax from "@/components/animations/Parallax";
import Reveal from "@/components/animations/Reveal";

/**
 * "New Season" promo, per the client's "Aurora" reference: an editorial
 * image with an off-white card floating over its edge — eyebrow, serif
 * headline, a line of copy and a shop CTA. Composed from the site's own
 * Parallax + Reveal so it drifts and reveals in step with everything else.
 */
export default function SeasonPromo() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-[1500px] px-6 py-24 md:px-10 md:py-32">
        <div className="relative grid items-center gap-8 md:grid-cols-12 md:gap-0">
          {/* Editorial image */}
          <div className="md:col-span-8 md:col-start-1 md:row-start-1">
            <Parallax speed={0.12}>
              <Reveal
                variant="mask"
                className="relative aspect-[4/5] overflow-hidden bg-sand-deep sm:aspect-[3/2]"
              >
                <Image
                  src="https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=1600&q=80"
                  alt="The RANGE Autumn — Winter season edit"
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover object-top"
                />
              </Reveal>
            </Parallax>
          </div>

          {/* Floating off-white card, overlapping the image on desktop */}
          <div className="relative z-10 md:col-span-5 md:col-start-8 md:row-start-1 md:-ml-24 md:self-center">
            <Reveal variant="rise">
              <div className="bg-cloud px-8 py-12 md:px-14 md:py-16">
                <p className="eyebrow">New In — AW MMXXVI</p>
                <h2 className="section-title mt-5 text-4xl md:text-5xl">
                  <span className="block">The New</span>
                  <span className="block">Season Edit</span>
                </h2>
                <p className="mt-6 max-w-sm text-sm font-light leading-relaxed text-stone md:text-base">
                  Considered layers for the colder months — tailoring, cashmere and
                  outerwear, made to be worn for years rather than seasons. Discover the
                  pieces defining the season ahead.
                </p>
                <Link href="/collection" className="btn btn-ghost mt-9">
                  Shop New In
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
