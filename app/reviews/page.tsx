import type { Metadata } from "next";
import { ExternalLink, PenLine } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionHeading from "@/components/shared/SectionHeading";
import ReviewCard from "@/components/shared/ReviewCard";
import StarRating from "@/components/shared/StarRating";
import Reveal from "@/components/shared/Reveal";
import JsonLd from "@/components/shared/JsonLd";
import CTABanner from "@/components/home/CTABanner";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { business, mapsUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Customer Reviews",
  description: `${business.rating.value.toFixed(1)} out of 5 rating from ${business.rating.count} Google reviews for ${business.name} near Hazratganj, Lucknow. Read what customers say about our mobile repair service.`,
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Reviews", path: "/reviews" }])} />
      <PageHeader
        eyebrow="Customer reviews"
        title="What Customers Say About Us"
        subtitle="Real feedback from Google reviews. We share exactly what customers have posted — nothing more."
        crumb={["Reviews"]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          {/* Rating summary */}
          <Reveal>
            <div className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-3xl border border-slate-200 bg-surface px-6 py-10 text-center shadow-sm">
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Google Rating
              </span>
              <StarRating rating={business.rating.value} size={30} label={`${business.rating.value} out of 5 Google rating`} />
              <p className="font-heading text-5xl font-bold text-dark">
                {business.rating.value.toFixed(1)}
              </p>
              <p className="text-sm text-slate-600">
                Based on {business.rating.count} Google review{business.rating.count === 1 ? "" : "s"}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
                >
                  <PenLine size={16} aria-hidden="true" />
                  Write a Review
                </a>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-dark transition-colors hover:border-primary hover:text-primary"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  View on Google Maps
                </a>
              </div>
              <p className="text-xs text-slate-500">
                The review link opens our Google Maps listing, where you can rate
                and review the shop.
              </p>
            </div>
          </Reveal>

          {/* Reviews */}
          <div className="mt-14">
            <SectionHeading
              eyebrow="Verified reviews"
              title="Google Reviews"
              subtitle="Reviews as posted by customers on Google."
            />
            <div className="mx-auto mt-8 grid max-w-3xl gap-5 sm:grid-cols-2">
              {business.reviews.map((review, i) => (
                <Reveal key={review.name} delay={i * 0.08}>
                  <ReviewCard name={review.name} rating={review.rating} text={review.text} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Had a Good Experience? Let Us Know"
        text="Your feedback helps other customers find us. Visit our Google listing to leave a review."
      />
    </>
  );
}
