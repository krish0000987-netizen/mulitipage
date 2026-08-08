import type { Metadata } from "next";
import { Clock, Hash, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import ContactForm from "@/components/shared/ContactForm";
import MapSection from "@/components/shared/MapSection";
import JsonLd from "@/components/shared/JsonLd";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { business, fullAddress, links } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description: `Contact ${business.name} near Hazratganj, Lucknow — call ${business.phoneDisplay}, WhatsApp, or visit Shriram Tower, Hazratganj Road, Near Shakti Bhawan, Lucknow 226018. Open daily 10 AM – 9 PM.`,
  path: "/contact",
});

const cards = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: [
      "Shriram Tower",
      "Hazratganj Road",
      "Near Shakti Bhawan",
      "Lucknow",
      "Uttar Pradesh 226018",
    ],
    href: links.directions,
    linkLabel: "Get Directions",
  },
  {
    icon: Phone,
    title: "Call",
    lines: [business.phoneDisplay],
    href: links.call,
    linkLabel: "Call Now",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    lines: [business.phoneDisplay, "Enquiries welcome"],
    href: links.whatsapp,
    linkLabel: "Chat on WhatsApp",
  },
  {
    icon: Clock,
    title: "Hours",
    lines: [business.hours.label, business.hours.time],
    href: undefined,
    linkLabel: undefined,
  },
  {
    icon: Hash,
    title: "Google Plus Code",
    lines: [business.plusCode],
    href: links.maps,
    linkLabel: "Open in Google Maps",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <PageHeader
        eyebrow="Get in touch"
        title="Contact Zeeshan Mobile & Repairing Centre"
        subtitle="Call, WhatsApp or visit us — whatever is easiest for you. We are open every day from 10:00 AM to 9:00 PM."
        crumb={["Contact"]}
      />

      {/* Contact cards */}
      <section className="bg-white py-14 sm:py-16" aria-label="Contact details">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, i) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={(i % 3) * 0.06}>
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:shadow-md">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 font-heading text-base font-bold text-dark">{card.title}</h2>
                    <div className="mt-1.5 flex-1 space-y-0.5">
                      {card.lines.map((line) => (
                        <p key={line} className="text-sm leading-relaxed text-slate-600">
                          {line}
                        </p>
                      ))}
                    </div>
                    {card.href && card.linkLabel ? (
                      <a
                        href={card.href}
                        target={card.href.startsWith("http") ? "_blank" : undefined}
                        rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
                      >
                        {card.linkLabel} →
                      </a>
                    ) : null}
                  </div>
                </Reveal>
              );
            })}

            {/* Address card copy (full address used in card 1; CTA block below) */}
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            Full address: {fullAddress}
          </p>
        </div>
      </section>

      {/* Form + info */}
      <section className="border-t border-slate-100 bg-surface py-16 sm:py-20" aria-labelledby="enquiry-heading">
        <div className="container-x grid items-start gap-10 lg:grid-cols-2">
          <Reveal>
            <div>
              <SectionHeading
                align="left"
                eyebrow="Send an enquiry"
                title="Send Us Your Repair Enquiry"
                subtitle="Fill in the form and your enquiry opens in WhatsApp with the details pre-filled. Prefer talking? Call us directly."
              />
              <ul className="mt-8 space-y-4 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
                    <Phone size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-dark">Call</p>
                    <p>{business.phoneDisplay}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
                    <MessageCircle size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-dark">WhatsApp</p>
                    <p>Fast replies during opening hours</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
                    <MapPin size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-dark">Visit</p>
                    <p>{fullAddress}</p>
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <MapSection />
    </>
  );
}
