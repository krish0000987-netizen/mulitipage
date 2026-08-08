import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { brands } from "@/lib/brands";
import Reveal from "@/components/shared/Reveal";

export default function BrandsStrip() {
  return (
    <section className="border-t border-slate-100 bg-white py-14 sm:py-16" aria-labelledby="brands-heading">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="brands-heading" className="font-heading text-2xl font-bold text-dark sm:text-3xl">
              We Repair All Major Brands
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              iPhones, Samsung, OnePlus and more — independent repair service for
              popular smartphone brands.
            </p>
          </div>
          <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2.5">
            {brands.map((brand) => (
              <li key={brand}>
                <span className="inline-block rounded-full border border-slate-200 bg-surface px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-primary/50 hover:text-primary">
                  {brand}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center">
            <Link
              href="/mobile-repair"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
            >
              See repair services by brand
              <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
