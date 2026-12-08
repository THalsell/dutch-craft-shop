import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";

const COPPER = "#b87333";
const PRODUCT_HREF = "/products/wellington-copper";

const FEATURES = [
  "Copper memory foam",
  '8" Quantum Edge pocket coil unit',
  "Gel-infused quilting foam",
  "High density foam layers",
  "12-year warranty",
];

const IMAGE = "/products/wellington-copper/homepage-wellington.webp";

const FIRMNESS: { name: string; feel: string }[] = [
  { name: "Firm", feel: "Firm tight top" },
  { name: "Luxury Firm", feel: "Medium-firm tight top" },
  { name: "Plush", feel: "Soft tight top" },
  { name: "Pillow Top", feel: '6" Euro pillow top' },
  { name: "Ultra Pillow Top", feel: "Extra-plush Euro pillow top" },
];

export function ReadyToShip() {
  return (
    <section className="pt-16 bg-white">
      {/* Heading */}
      <Container className="text-center">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em]" style={{ color: COPPER }}>
          Now Available for Your Home
        </p>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-charcoal tracking-tight">
          Wellington Copper
        </h2>
        <p className="mt-2 font-display text-xl sm:text-2xl italic text-charcoal">
          Five-star sleep. Every night.
        </p>
        <p className="mt-2 text-slate text-base leading-relaxed max-w-2xl mx-auto">
          Bring the comfort of a luxury resort to your own bedroom, with a mattress delivered right to your door.
        </p>
        <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-1.5">
          {FEATURES.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-charcoal">
              <span className="w-1.5 h-1.5 flex-shrink-0" style={{ backgroundColor: COPPER }} />
              {f}
            </li>
          ))}
        </ul>
      </Container>

      {/* Image + firmness options */}
      <Container className="mt-8 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-center">
          <Link href={PRODUCT_HREF} className="group relative block lg:col-span-3 overflow-hidden aspect-[3/2]">
            <Image
              src={IMAGE}
              alt="Wellington Copper mattress in a resort-style bedroom"
              fill
              className="object-cover object-[center_65%] transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </Link>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate">
              Available in 5 firmness options
            </h3>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {FIRMNESS.map((f) => (
                <li key={f.name} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="font-display text-xl font-semibold text-charcoal">{f.name}</span>
                  <span className="text-sm text-slate text-right">{f.feel}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      {/* Ready to Ship banner */}
      <div className="text-white" style={{ backgroundColor: COPPER }}>
        <Container className="py-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-center">
          <p className="flex items-center gap-3 font-display text-2xl sm:text-3xl font-semibold">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Ready to Ship
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={PRODUCT_HREF}
              className="inline-flex items-center h-11 px-6 bg-white text-charcoal text-sm font-semibold tracking-wide hover:bg-fog transition-colors"
            >
              Shop Wellington Copper
            </Link>
            <a href="tel:+19312434425" className="text-sm font-medium underline-offset-4 hover:underline">
              Or call 931-243-4425
            </a>
          </div>
        </Container>
      </div>
    </section>
  );
}
