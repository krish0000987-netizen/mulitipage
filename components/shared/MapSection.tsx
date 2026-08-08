import { ExternalLink, MapPin } from "lucide-react";
import { business, fullAddress, mapsUrl, plusCodeQuery } from "@/lib/site";

export default function MapSection({
  title = "Find Us on the Map",
}: {
  title?: string;
}) {
  // Keyless embed uses the provided address / plus code (VW7F+MJ Lucknow) —
  // no coordinates are invented. Optionally set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
  // in .env.local to use the official Maps Embed API instead.
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const embedSrc = apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodeURIComponent(plusCodeQuery)}`
    : `https://www.google.com/maps?q=${encodeURIComponent(plusCodeQuery)}&output=embed`;

  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="map-heading">
      <div className="container-x">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Location
            </p>
            <h2 id="map-heading" className="text-2xl font-bold text-dark sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              {business.name} — {fullAddress}
            </p>
          </div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-dark transition-colors hover:border-primary hover:text-primary"
          >
            <ExternalLink size={16} aria-hidden="true" />
            Open in Google Maps
          </a>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <iframe
            src={embedSrc}
            title={`Map showing the location of ${business.name} in ${business.address.city}`}
            width="100%"
            height="420"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={16} className="text-primary" aria-hidden="true" />
          Plus Code: <span className="font-semibold text-dark">{business.plusCode}</span>
        </p>
      </div>
    </section>
  );
}
