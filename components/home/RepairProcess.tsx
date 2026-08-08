import { MessageCircle, SearchCheck, Wrench, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { business } from "@/lib/site";

const steps = [
  {
    icon: MessageCircle,
    step: "01",
    title: "Contact Us",
    text: `Call or WhatsApp your repair requirement to ${business.phoneDisplay}.`,
  },
  {
    icon: SearchCheck,
    step: "02",
    title: "Device Inspection",
    text: "The phone is checked to identify the problem before any work begins.",
  },
  {
    icon: Wrench,
    step: "03",
    title: "Repair",
    text: "The required repair is performed with care and the right tools.",
  },
  {
    icon: ShieldCheck,
    step: "04",
    title: "Quality Check",
    text: "The device is checked before handover to make sure it is working properly.",
  },
];

export default function RepairProcess() {
  return (
    <section className="bg-dark py-16 sm:py-20" aria-labelledby="process-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="How it works"
          title="Simple 4-Step Repair Process"
          subtitle="From enquiry to handover — a straightforward process with no surprises."
          dark
        />

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal as="li" key={step.step} delay={i * 0.08}>
                <div className="relative h-full rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10 transition-all duration-300 hover:bg-white/[0.1]">
                  <span className="font-heading text-4xl font-bold text-white/15">
                    {step.step}
                  </span>
                  <span className="mt-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/20 text-accent">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.text}</p>
                  {i < steps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute -right-4 top-1/2 hidden h-px w-8 -translate-y-1/2 bg-gradient-to-r from-white/30 to-transparent lg:block"
                    />
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
