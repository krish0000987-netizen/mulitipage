import Link from "next/link";
import {
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Smartphone,
  Star,
} from "lucide-react";
import { business, directionsUrl, fullAddress, links } from "@/lib/site";
import { services } from "@/lib/services";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Mobile Repair", href: "/mobile-repair" },
  { label: "Accessories", href: "/accessories" },
  { label: "Buy & Sell Phones", href: "/buy-sell" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-dark pb-24 text-slate-300 md:pb-0">
      <div className="container-x py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5" aria-label={`${business.name} — home`}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white">
                <Smartphone size={22} aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block font-heading text-base font-bold text-white">
                  Zeeshan Mobile
                </span>
                <span className="block text-xs text-slate-400">& Repairing Centre</span>
              </span>
            </Link>
            <p className="mt-4 font-heading text-sm font-medium text-accent">
              {business.nameHindi}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {business.tagline} — trusted mobile repair and mobile store services
              in Lucknow.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <span className="flex items-center gap-1 rounded-full bg-white/5 px-3 py-1.5 text-amber-400">
                <Star size={14} className="fill-amber-400" aria-hidden="true" />
                {business.rating.value.toFixed(1)}
              </span>
              <span className="text-xs text-slate-400">
                {business.rating.count} Google Reviews
              </span>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {services.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/buy-sell"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Buy & Sell Phones
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-slate-400 transition-colors hover:text-white"
                >
                  <MapPin size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{fullAddress}</span>
                </a>
              </li>
              <li>
                <a
                  href={links.call}
                  className="flex items-center gap-2.5 text-slate-400 transition-colors hover:text-white"
                >
                  <Phone size={16} className="shrink-0 text-accent" aria-hidden="true" />
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-400 transition-colors hover:text-white"
                >
                  <MessageCircle size={16} className="shrink-0 text-accent" aria-hidden="true" />
                  WhatsApp Us
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={16} className="shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {business.hours.label}: {business.hours.time}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 {business.name}. All rights reserved.</p>
          <p>Representative images used · Independent repair centre</p>
        </div>
      </div>
    </footer>
  );
}
