import Link from "next/link";
import { Home, MessageCircle, Phone, Search } from "lucide-react";
import { business, links } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="bg-glow flex flex-1 items-center justify-center bg-surface px-6 py-24 text-center">
      <div className="max-w-md">
        <p className="font-heading text-7xl font-bold text-primary">404</p>
        <h1 className="mt-4 text-2xl font-bold text-dark sm:text-3xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          The page you are looking for does not exist. Head back home, or contact
          us for any help.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            <Home size={16} aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-dark transition-colors hover:border-primary hover:text-primary"
          >
            <Search size={16} aria-hidden="true" />
            Our Services
          </Link>
          <a
            href={links.call}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-dark transition-colors hover:border-primary hover:text-primary"
          >
            <Phone size={16} aria-hidden="true" />
            Call {business.phoneDisplay}
          </a>
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
          >
            <MessageCircle size={16} aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
