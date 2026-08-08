import { MapPin, MessageCircle, Phone } from "lucide-react";
import { business, links } from "@/lib/site";
import Reveal from "@/components/shared/Reveal";

export default function CTABanner({
  title = "Need a Phone Repair or a New Accessory?",
  text = "Call or WhatsApp us — we will check your device, give you a clear estimate and get it working again.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-label="Contact us" className="bg-white pb-16 sm:pb-20">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-primary-dark px-6 py-12 text-center shadow-xl shadow-primary/20 sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.5) 1px, transparent 1px), radial-gradient(circle at 80% 60%, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-heading text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                {title}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-blue-100 sm:text-base">
                {text}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={links.call}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-semibold text-primary shadow-md transition-all hover:bg-blue-50 active:scale-[0.98]"
                >
                  <Phone size={19} aria-hidden="true" />
                  Call {business.phoneDisplay}
                </a>
                <a
                  href={links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-whatsapp-dark active:scale-[0.98]"
                >
                  <MessageCircle size={19} aria-hidden="true" />
                  WhatsApp Us
                </a>
                <a
                  href={links.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-base font-semibold text-white transition-all hover:bg-white/10 active:scale-[0.98]"
                >
                  <MapPin size={19} aria-hidden="true" />
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
