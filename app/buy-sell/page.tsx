import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeftRight, BadgeCheck, MessageCircle, Phone, ShoppingBag, Tag } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import JsonLd from "@/components/shared/JsonLd";
import CTABanner from "@/components/home/CTABanner";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { buySellImage } from "@/lib/images";
import { business, links, whatsappLink } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Buy, Sell & Exchange Phones in Lucknow",
  description:
    "Enquire about used phones, sell your old phone, phone exchange and refurbished phones at Zeeshan Mobile & Repairing Centre near Hazratganj, Lucknow. Call or WhatsApp for current availability.",
  path: "/buy-sell",
});

const sections = [
  {
    icon: ShoppingBag,
    title: "Buy Used Phones",
    text: "Looking for a good used phone? Contact the shop to enquire about currently available used phones.",
  },
  {
    icon: Tag,
    title: "Sell Your Old Phone",
    text: "Have an old phone you no longer use? Enquire about selling your device and get a fair assessment.",
  },
  {
    icon: ArrowLeftRight,
    title: "Phone Exchange",
    text: "Want to exchange your current device? Enquire about exchange options for your phone.",
  },
  {
    icon: BadgeCheck,
    title: "Refurbished Phones",
    text: "Interested in a refurbished device? Contact us to enquire about refurbished phone availability.",
  },
];

export default function BuySellPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Buy & Sell", path: "/buy-sell" }])} />
      <PageHeader
        eyebrow="Buy & sell"
        title="Buy & Sell Phones"
        subtitle="Enquire about used phones, selling your old device, exchanges and refurbished phones. Availability changes — message us and we will let you know what is currently available."
        crumb={["Buy & Sell"]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-3xl shadow-xl shadow-primary/10 ring-1 ring-slate-200">
              <Image
                src={buySellImage.src}
                alt={buySellImage.alt}
                width={1200}
                height={800}
                sizes="(max-width: 1024px) 100vw, 600px"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="How it works"
              title="Buying, Selling & Exchanging — the Simple Way"
              subtitle="Every device is assessed individually. We do not publish fixed inventory or prices because availability changes — just ask, and we will tell you what is available today."
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {sections.map((s, i) => {
                const Icon = s.icon;
                return (
                  <Reveal as="li" key={s.title} delay={i * 0.06}>
                    <div className="h-full rounded-2xl border border-slate-200 bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:shadow-md">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <h3 className="mt-3 font-heading text-base font-bold text-dark">{s.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Enquiry strip */}
      <section className="border-t border-slate-100 bg-surface py-16 sm:py-20" aria-labelledby="enquiry-heading">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <SectionHeading
              eyebrow="Enquire now"
              title="Tell Us What You Need"
              subtitle={`Message us on WhatsApp or call ${business.phoneDisplay} — let us know the phone model you are interested in or the device you want to sell, and we will help.`}
            />
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={whatsappLink(`Hello, I would like to enquire about buying/selling/exchanging a phone at ${business.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-base font-semibold text-white shadow-sm shadow-whatsapp/30 transition-all hover:bg-whatsapp-dark active:scale-[0.98]"
              >
                <MessageCircle size={19} aria-hidden="true" />
                WhatsApp Enquiry
              </a>
              <a
                href={links.call}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-white shadow-sm shadow-primary/30 transition-all hover:bg-primary-dark active:scale-[0.98]"
              >
                <Phone size={19} aria-hidden="true" />
                Call {business.phoneDisplay}
              </a>
            </div>
            <p className="mt-5 text-xs text-slate-500">
              No fake inventory, no fixed price lists — real availability, checked for you on request.
            </p>
          </div>
        </div>
      </section>

      <CTABanner
        title="Have a Device to Sell or Exchange?"
        text="Bring it along or message us first — we will check your device and discuss the options."
      />
    </>
  );
}
