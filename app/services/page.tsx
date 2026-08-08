import type { Metadata } from "next";
import PageHeader from "@/components/shared/PageHeader";
import JsonLd from "@/components/shared/JsonLd";
import RepairProcess from "@/components/home/RepairProcess";
import CTABanner from "@/components/home/CTABanner";
import ServiceDetailGrid from "@/components/services/ServiceDetailGrid";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mobile Repair Services in Lucknow",
  description:
    "Professional mobile repair services in Lucknow: screen replacement, battery replacement, charging port repair, camera repair, motherboard repair, software repair, data recovery & more near Hazratganj.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }])} />
      <PageHeader
        eyebrow="What we repair"
        title="Mobile Repair Services"
        subtitle="Professional solutions for common smartphone hardware and software problems. Call or WhatsApp for a quick estimate — many repairs are completed the same day."
        crumb={["Services"]}
      />
      <ServiceDetailGrid />
      <RepairProcess />
      <CTABanner
        title="Not Sure What's Wrong With Your Phone?"
        text="Bring it in or message us — we will inspect the device and tell you exactly what it needs before any work begins."
      />
    </>
  );
}
