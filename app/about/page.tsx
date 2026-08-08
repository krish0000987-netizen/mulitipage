import type { Metadata } from "next";
import Image from "next/image";
import {
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Smartphone,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import CTAButtons from "@/components/shared/CTAButtons";
import JsonLd from "@/components/shared/JsonLd";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { aboutImage } from "@/lib/images";
import { business, fullAddress } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description: `Learn about ${business.name} — a mobile phone store and repair centre near Hazratganj, Lucknow, focused on reliable repair, quality service and customer convenience.`,
  path: "/about",
});

const highlights = [
  { icon: Wrench, title: "Reliable Service", text: "Devices are diagnosed properly and repaired with care." },
  { icon: Smartphone, title: "Professional Repair", text: "Screen, battery, charging, camera, software and more." },
  { icon: Users, title: "Customer Convenience", text: "Simple enquiry — call or WhatsApp and bring your device in." },
  { icon: Sparkles, title: "Smartphone Troubleshooting", text: "We help identify the real problem before any repair." },
  { icon: CheckCircle2, title: "Mobile Accessories", text: "Covers, chargers, cables, earbuds and more at the shop." },
  { icon: Sparkles, title: "Quality-Focused Service", text: "Every device is checked before handover." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About Us", path: "/about" }])} />
      <PageHeader
        eyebrow="About us"
        title="About Zeeshan Mobile & Repairing Centre"
        subtitle={`${business.name} is a mobile phone store and repair centre in Lucknow, helping customers with smartphone repairs, accessories and mobile solutions — conveniently located near Hazratganj.`}
        crumb={["About Us"]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-xl shadow-primary/10 ring-1 ring-slate-200">
                <Image
                  src={aboutImage.src}
                  alt={aboutImage.alt}
                  width={1200}
                  height={900}
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-lg ring-1 ring-slate-100 sm:left-8">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-bold text-dark">Near Hazratganj</p>
                  <p className="text-xs text-slate-500">Lucknow, UP 226018</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-heading text-2xl font-bold text-dark sm:text-3xl">
              Your Local Mobile Repair &amp; Phone Store
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              {business.name} ({business.nameHindi}) is a mobile phone store and
              repairing centre serving customers in Lucknow. We understand how
              important your phone is — for calls, work, photos and everything in
              between — and we focus on getting it back in your hands, working
              properly.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              From broken screens and weak batteries to charging issues, software
              problems and accessory needs, our team provides straightforward,
              quality-focused service. We explain the problem clearly, give you an
              estimate before starting, and check every device before handover.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlights.map((h) => {
                const Icon = h.icon;
                return (
                  <li key={h.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-dark">{h.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{h.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Visit info */}
      <section className="border-t border-slate-100 bg-surface py-16 sm:py-20" aria-labelledby="visit-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Visit us"
            title="Find the Centre"
            subtitle="We are open every day and easy to reach. Call before visiting to check availability."
          />
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-3">
            <Reveal>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <MapPin size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-dark">Address</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{fullAddress}</p>
                <p className="mt-2 text-xs text-slate-500">Plus Code: {business.plusCode}</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Phone size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-dark">Call</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  <a href={`tel:${business.phoneRaw}`} className="font-semibold text-primary hover:underline">
                    {business.phoneDisplay}
                  </a>
                </p>
                <p className="mt-2 text-xs text-slate-500">Calls &amp; WhatsApp enquiries welcome</p>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Clock size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-dark">Opening Hours</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {business.hours.label}
                  <br />
                  {business.hours.time}
                </p>
              </div>
            </Reveal>
          </div>
          <div className="mt-10 text-center">
            <CTAButtons size="lg" align="center" />
          </div>
        </div>
      </section>
    </>
  );
}
