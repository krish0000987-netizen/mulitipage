import {
  MapPin,
  Gem,
  HeartHandshake,
  ShieldCheck,
  Timer,
  Wallet,
} from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";

const items = [
  { icon: Timer, title: "Fast Service", text: "Quick turnaround — many repairs are done the same day." },
  { icon: ShieldCheck, title: "Professional Repair", text: "Careful work with the right tools and techniques." },
  { icon: Wallet, title: "Affordable Solutions", text: "Fair, clear pricing discussed before work starts." },
  { icon: Gem, title: "Quality Parts", text: "We use quality components for repairs." },
  { icon: HeartHandshake, title: "Customer Focused", text: "Plain advice and honest assessment of your device." },
  { icon: MapPin, title: "Convenient Location", text: "Easily reachable near Shakti Bhawan, Hazratganj, Lucknow." },
];

export default function WhyChooseUs() {
  return (
    <section className="border-t border-slate-100 bg-surface py-16 sm:py-20" aria-labelledby="why-choose-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why choose us"
          title="Why Choose Zeeshan Mobile & Repairing Centre?"
          subtitle="A local repair centre focused on getting your phone working again — quickly and without surprises."
        />

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal as="li" key={item.title} delay={i * 0.06}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white shadow-sm shadow-primary/25">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-dark">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
