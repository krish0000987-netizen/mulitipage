import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { services } from "@/lib/services";
import { serviceImages } from "@/lib/images";
import { business, links, whatsappLink } from "@/lib/site";
import Reveal from "@/components/shared/Reveal";

export default function ServiceDetailGrid() {
  return (
    <section className="bg-white py-16 sm:py-20" aria-label="Repair services list">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service, i) => {
            const image = serviceImages[service.slug];
            const Icon = service.icon;
            return (
              <Reveal key={service.slug} delay={(i % 2) * 0.06}>
                <article
                  id={service.slug}
                  className="group flex h-full scroll-mt-32 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
                >
                  <div className="relative h-52 overflow-hidden sm:h-56">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" aria-hidden="true" />
                    <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary shadow-md">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-heading text-xl font-bold text-dark">{service.title}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{service.details}</p>
                    <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                      <Link
                        href={whatsappLink(
                          `Hello, I would like to enquire about ${service.title} at ${business.name}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
                      >
                        <MessageCircle size={16} aria-hidden="true" />
                        Enquire on WhatsApp
                      </Link>
                      <Link
                        href={links.call}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-dark transition-colors hover:border-primary hover:text-primary"
                      >
                        <Phone size={16} aria-hidden="true" />
                        Call
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
