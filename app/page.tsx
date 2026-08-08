import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import QuickActions from "@/components/home/QuickActions";
import TrustSection from "@/components/home/TrustSection";
import ServicesGrid from "@/components/home/ServicesGrid";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import RepairProcess from "@/components/home/RepairProcess";
import BrandsStrip from "@/components/home/BrandsStrip";
import ReviewsSection from "@/components/home/ReviewsSection";
import CTABanner from "@/components/home/CTABanner";
import MapSection from "@/components/shared/MapSection";
import JsonLd from "@/components/shared/JsonLd";
import { buildMetadata, localBusinessSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Zeeshan Mobile & Repairing Centre | Mobile Repair & Store in Lucknow",
  description:
    "Expert mobile phone repair & mobile store near Hazratganj, Lucknow. Screen replacement, battery replacement, accessories & more. Open daily 10 AM – 9 PM. Call 070075 45764.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <Hero />
      <QuickActions />
      <TrustSection />
      <ServicesGrid />
      <WhyChooseUs />
      <RepairProcess />
      <BrandsStrip />
      <ReviewsSection />
      <CTABanner />
      <MapSection />
    </>
  );
}
