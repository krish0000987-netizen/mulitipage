import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { business, mapsUrl } from "@/lib/site";
import SectionHeading from "@/components/shared/SectionHeading";
import ReviewCard from "@/components/shared/ReviewCard";
import Reveal from "@/components/shared/Reveal";

export default function ReviewsSection() {
  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="reviews-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Customer feedback"
          title="What Our Customers Say"
          subtitle={`${business.rating.value.toFixed(1)} out of 5 based on ${business.rating.count} Google reviews.`}
        />

        <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
          {business.reviews.map((review, i) => (
            <Reveal key={review.name} delay={i * 0.08}>
              <ReviewCard name={review.name} rating={review.rating} text={review.text} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/reviews"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            See All Reviews
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-dark transition-colors hover:border-primary hover:text-primary"
          >
            <ExternalLink size={16} aria-hidden="true" />
            Find Us on Google
          </a>
        </div>
      </div>
    </section>
  );
}
