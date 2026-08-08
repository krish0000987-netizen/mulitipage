import type { Metadata } from "next";
import Image from "next/image";
import {
  BatteryCharging,
  Cable,
  Car,
  Headphones,
  MemoryStick,
  MessageCircle,
  MonitorSmartphone,
  Music,
  Plug,
  Shield,
  Smartphone,
  Speaker,
  Usb,
  Zap,
  type LucideIcon,
} from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import JsonLd from "@/components/shared/JsonLd";
import CTABanner from "@/components/home/CTABanner";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { accessoriesImage } from "@/lib/images";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Mobile Accessories in Lucknow",
  description:
    "Mobile accessories near Hazratganj, Lucknow: phone covers, tempered glass, chargers, fast chargers, USB cables, power banks, earphones, wireless earbuds, speakers, neckbands, car chargers, holders, memory cards & OTG cables.",
  path: "/accessories",
});

type Accessory = {
  name: string;
  text: string;
  icon: LucideIcon;
};

const accessories: Accessory[] = [
  { name: "Phone Covers", text: "Protective covers in a variety of styles and colours.", icon: Smartphone },
  { name: "Tempered Glass", text: "Screen protectors to guard against scratches and cracks.", icon: Shield },
  { name: "Chargers", text: "Standard wall chargers for everyday charging.", icon: Plug },
  { name: "Fast Chargers", text: "Fast-charging adapters for compatible devices.", icon: Zap },
  { name: "USB Cables", text: "USB, micro-USB and USB-C cables in different lengths.", icon: Usb },
  { name: "Power Banks", text: "Portable charging for phones on the go.", icon: BatteryCharging },
  { name: "Earphones", text: "Wired earphones for calls and music.", icon: Headphones },
  { name: "Wireless Earbuds", text: "True-wireless earbuds for hands-free listening.", icon: Music },
  { name: "Bluetooth Speakers", text: "Portable speakers for music anywhere.", icon: Speaker },
  { name: "Neckbands", text: "Wireless neckband earphones for all-day comfort.", icon: Headphones },
  { name: "Car Chargers", text: "Chargers for charging your phone while driving.", icon: Car },
  { name: "Mobile Holders", text: "Desktop and car holders for hands-free use.", icon: MonitorSmartphone },
  { name: "Memory Cards", text: "Memory cards for extra storage.", icon: MemoryStick },
  { name: "OTG Cables", text: "Connect pen drives and accessories to your phone.", icon: Cable },
];

export default function AccessoriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Accessories", path: "/accessories" }])} />
      <PageHeader
        eyebrow="Mobile accessories"
        title="Mobile Accessories"
        subtitle="Everyday accessories for your phone — visit the shop to check current stock and prices, or message us on WhatsApp for availability."
        crumb={["Accessories"]}
      />

      {/* Banner image */}
      <section className="bg-white pb-4" aria-hidden="true">
        <div className="container-x">
          <Reveal>
            <div className="relative h-52 overflow-hidden rounded-3xl sm:h-64">
              <Image
                src={accessoriesImage.src}
                alt={accessoriesImage.alt}
                fill
                sizes="(max-width: 640px) 100vw, 1280px"
                className="object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-dark/60 to-transparent" aria-hidden="true" />
              <p className="absolute bottom-5 left-6 max-w-sm font-heading text-xl font-bold text-white sm:text-2xl">
                Accessories for every phone, at the shop near Hazratganj
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16" aria-labelledby="accessories-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Categories"
            title="What We Stock"
            subtitle="Availability changes — enquire on WhatsApp or visit the shop to see the current range."
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {accessories.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal as="li" key={item.name} delay={(i % 4) * 0.05}>
                  <div className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon size={23} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-heading text-base font-bold text-dark">{item.name}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                    <a
                      href={whatsappLink(`Hello, I would like to enquire about ${item.name} at Zeeshan Mobile & Repairing Centre.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-whatsapp-dark transition-colors hover:text-whatsapp"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      Enquire
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <CTABanner
        title="Looking for a Specific Accessory?"
        text="Message us on WhatsApp and we will check availability for you before you visit."
      />
    </>
  );
}
