import { MapPin, MessageCircle, Phone } from "lucide-react";
import { business, links } from "@/lib/site";
import Reveal from "@/components/shared/Reveal";

const actions = [
  {
    icon: Phone,
    title: "Call Now",
    subtitle: business.phoneDisplay,
    href: links.call,
    external: false,
    accent: "text-accent",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    subtitle: "Send an enquiry message",
    href: links.whatsapp,
    external: true,
    accent: "text-whatsapp",
  },
  {
    icon: MapPin,
    title: "Get Directions",
    subtitle: "Shriram Tower, Hazratganj Road",
    href: links.directions,
    external: true,
    accent: "text-primary",
  },
];

export default function QuickActions() {
  return (
    <section aria-label="Quick actions" className="bg-dark">
      <div className="container-x -mt-8 pb-14 sm:pb-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {actions.map((action, i) => {
            const Icon = action.icon;
            return (
              <Reveal key={action.title} delay={i * 0.08}>
                <a
                  href={action.href}
                  {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full items-center gap-4 rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.1] hover:ring-white/20"
                >
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 ${action.accent}`}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-heading text-base font-bold text-white">
                      {action.title}
                    </span>
                    <span className="block truncate text-sm text-slate-400">
                      {action.subtitle}
                    </span>
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
