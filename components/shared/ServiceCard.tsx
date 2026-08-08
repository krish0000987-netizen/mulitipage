import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Service } from "@/lib/services";
import { serviceImages } from "@/lib/images";
import { whatsappLink } from "@/lib/site";

export default function ServiceCard({
  service,
  anchor = false,
}: {
  service: Service;
  /** Add an id anchor so footer / cross-page links can deep-link. */
  anchor?: boolean;
}) {
  const image = serviceImages[service.slug];
  const Icon = service.icon;

  return (
    <article
      id={anchor ? service.slug : undefined}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
    >
      <div className="relative h-44 overflow-hidden sm:h-48">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" aria-hidden="true" />
        <div className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary shadow-md">
          <Icon size={22} aria-hidden="true" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-dark">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {service.description}
        </p>
        <div className="mt-4 flex items-center gap-4 border-t border-slate-100 pt-4">
          <Link
            href={whatsappLink(
              `Hello, I would like to enquire about ${service.title} at Zeeshan Mobile & Repairing Centre.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-whatsapp-dark transition-colors hover:text-whatsapp"
          >
            <MessageCircle size={16} aria-hidden="true" />
            Enquire
          </Link>
          <Link
            href={`/services#${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
          >
            Details
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
