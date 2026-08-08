import Link from "next/link";
import {
  BadgeCheck,
  HandCoins,
  HeartHandshake,
  Smile,
  Timer,
  Wrench,
} from "lucide-react";
import { business } from "@/lib/site";
import StarRating from "@/components/shared/StarRating";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";

const trustItems = [
  { icon: Wrench, title: "Experienced Technician", text: "Careful diagnosis and professional repair work." },
  { icon: BadgeCheck, title: "Quality Repair", text: "Devices are checked before handover." },
  { icon: HandCoins, title: "Affordable Pricing", text: "Clear estimates before any work begins." },
  { icon: Timer, title: "Fast Service", text: "Many repairs completed the same day." },
  { icon: Smile, title: "Customer Satisfaction", text: "Friendly service with a focus on results." },
  { icon: HeartHandshake, title: "Professional Service", text: "Straightforward advice on what your phone needs." },
];

export default function TrustSection() {
  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="trust-heading">
      <div className="container-x">
        {/* Rating banner */}
        <Reveal>
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 rounded-3xl border border-slate-200 bg-surface px-6 py-8 text-center shadow-sm">
            <StarRating rating={business.rating.value} size={26} label={`${business.rating.value} out of 5 Google rating`} />
            <div>
              <p className="font-heading text-3xl font-bold text-dark">
                {business.rating.value.toFixed(1)} Google Rating
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Based on {business.rating.count} Google review
                {business.rating.count === 1 ? "" : "s"}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/reviews"
                className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Read Reviews
              </Link>
              <Link
                href="/faq"
                className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-dark transition-colors hover:border-primary hover:text-primary"
              >
                Common Questions
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-14">
          <SectionHeading
            eyebrow="Why customers trust us"
            title="A Repair Centre You Can Rely On"
            subtitle="Every device is inspected, repaired with care and checked before handover."
          />
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trustItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal as="li" key={item.title} delay={i * 0.06}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-bold text-dark">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
