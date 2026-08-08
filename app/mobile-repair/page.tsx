import type { Metadata } from "next";
import { Check, Smartphone } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import JsonLd from "@/components/shared/JsonLd";
import RepairProcess from "@/components/home/RepairProcess";
import CTABanner from "@/components/home/CTABanner";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { brands, brandServices } from "@/lib/brands";

export const metadata: Metadata = buildMetadata({
  title: "Mobile Repair by Brand — iPhone, Samsung, OnePlus & More",
  description:
    "Professional mobile phone repair for iPhone, Samsung, OnePlus, Vivo, Oppo, Realme, Xiaomi, Motorola, Google Pixel & Nothing in Lucknow. Display, battery, charging, camera, speaker & motherboard repair near Hazratganj.",
  path: "/mobile-repair",
});

export default function MobileRepairPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Mobile Repair", path: "/mobile-repair" }])} />
      <PageHeader
        eyebrow="By brand"
        title="Professional Mobile Phone Repair"
        subtitle="We repair popular smartphone brands — display, battery, charging, camera, speaker, microphone, software and motherboard issues. We are an independent repair centre and not an official brand service provider."
        crumb={["Mobile Repair"]}
      />

      <section className="bg-white py-16 sm:py-20" aria-labelledby="brand-repair-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Brands we service"
            title="Repair Services by Brand"
            subtitle="Select your brand — the same careful inspection and repair process applies to every device."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand, i) => (
              <Reveal key={brand} delay={(i % 3) * 0.06}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-white hover:shadow-lg hover:shadow-primary/10">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary shadow-sm ring-1 ring-slate-200 transition-colors group-hover:bg-primary group-hover:text-white">
                      <Smartphone size={22} aria-hidden="true" />
                    </span>
                    <h2 className="font-heading text-lg font-bold text-dark">{brand}</h2>
                  </div>
                  <ul className="mt-5 grid grid-cols-1 gap-2.5">
                    {brandServices.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-sm text-slate-600">
                        <Check size={15} className="shrink-0 text-primary" aria-hidden="true" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-slate-500">
            Brand names are used for identification only. We are an independent
            repair centre and are not authorised by or affiliated with Apple,
            Samsung, OnePlus or any other manufacturer.
          </p>
        </div>
      </section>

      <RepairProcess />
      <CTABanner
        title="Repair Enquiry for Your Phone Model?"
        text="Tell us your phone model and the problem — we will check it and give you a clear estimate."
      />
    </>
  );
}
