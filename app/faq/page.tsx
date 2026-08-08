import type { Metadata } from "next";
import PageHeader from "@/components/shared/PageHeader";
import FAQAccordion from "@/components/shared/FAQAccordion";
import JsonLd from "@/components/shared/JsonLd";
import CTABanner from "@/components/home/CTABanner";
import { buildMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { faqs } from "@/lib/faqs";
import { business } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Common questions about mobile repair at Zeeshan Mobile & Repairing Centre, Lucknow — screen repair, battery replacement, repair time, iPhone & Samsung repair, accessories, WhatsApp contact, location and hours.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "FAQ", path: "/faq" }])} />
      <PageHeader
        eyebrow="Help centre"
        title="Frequently Asked Questions"
        subtitle={`Answers to the questions customers ask us most. Still unsure? Call or WhatsApp ${business.phoneDisplay}.`}
        crumb={["FAQ"]}
      />

      <section className="bg-white py-14 sm:py-16" aria-label="Frequently asked questions">
        <div className="container-x">
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      <CTABanner
        title="Still Have a Question?"
        text="Ask us directly — call or WhatsApp and we will be happy to help."
      />
    </>
  );
}
