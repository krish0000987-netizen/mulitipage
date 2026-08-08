import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services, type Service } from "@/lib/services";
import ServiceCard from "@/components/shared/ServiceCard";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";

export default function ServicesGrid({
  items = services,
  anchor = false,
  heading = "Our Mobile Repair Services",
  subtitle = "Professional solutions for common smartphone hardware and software problems.",
  showAllLink = false,
}: {
  items?: Service[];
  anchor?: boolean;
  heading?: string;
  subtitle?: string;
  showAllLink?: boolean;
}) {
  return (
    <section className="bg-surface py-16 sm:py-20" aria-labelledby="services-heading">
      <div className="container-x">
        <SectionHeading eyebrow="What we repair" title={heading} subtitle={subtitle} />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 4) * 0.06}>
              <ServiceCard service={service} anchor={anchor} />
            </Reveal>
          ))}
        </div>

        {showAllLink ? (
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-dark transition-colors hover:border-primary hover:text-primary"
            >
              View All Services
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
