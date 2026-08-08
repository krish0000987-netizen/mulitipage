import type { Metadata } from "next";
import PageHeader from "@/components/shared/PageHeader";
import Gallery from "@/components/shared/Gallery";
import JsonLd from "@/components/shared/JsonLd";
import CTABanner from "@/components/home/CTABanner";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Gallery",
  description:
    "Photos of mobile repair work, repair tools, smartphones and accessories — a look inside Zeeshan Mobile & Repairing Centre near Hazratganj, Lucknow. (Representative images.)",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Gallery", path: "/gallery" }])} />
      <PageHeader
        eyebrow="Gallery"
        title="Our Repair Work & Store"
        subtitle="A look at mobile repair work, tools, smartphones and accessories. Images shown are representative stock photos — visit the shop to see the real thing."
        crumb={["Gallery"]}
      />
      <section className="bg-white py-14 sm:py-16" aria-label="Photo gallery">
        <div className="container-x">
          <Gallery />
        </div>
      </section>
      <CTABanner
        title="See It Yourself — Visit the Shop"
        text="Pictures are nice, but the real experience is at the shop. Call or WhatsApp before you come."
      />
    </>
  );
}
