"use client";

import { MapPin, MessageCircle, Phone } from "lucide-react";
import { business, links } from "@/lib/site";

export default function FloatingActions() {
  return (
    <>
      {/* Mobile bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur-md md:hidden">
        <nav aria-label="Quick actions" className="grid grid-cols-3 divide-x divide-slate-200">
          <a
            href={links.call}
            className="flex flex-col items-center gap-1 py-2.5 text-primary"
          >
            <Phone size={20} aria-hidden="true" />
            <span className="text-[11px] font-semibold">Call</span>
          </a>
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 py-2.5 text-whatsapp-dark"
          >
            <MessageCircle size={20} aria-hidden="true" />
            <span className="text-[11px] font-semibold">WhatsApp</span>
          </a>
          <a
            href={links.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 py-2.5 text-dark"
          >
            <MapPin size={20} aria-hidden="true" />
            <span className="text-[11px] font-semibold">Directions</span>
          </a>
        </nav>
      </div>

      {/* Desktop WhatsApp bubble */}
      <a
        href={links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${business.name} on WhatsApp`}
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-whatsapp/40 transition-transform hover:scale-110 md:flex"
      >
        <MessageCircle size={26} aria-hidden="true" />
      </a>
    </>
  );
}
