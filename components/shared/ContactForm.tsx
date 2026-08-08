"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, MessageCircle, Phone } from "lucide-react";
import { business, links, whatsappLink } from "@/lib/site";
import { services } from "@/lib/services";

type FormState = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

const initialForm: FormState = { name: "", phone: "", service: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");

  function validate(): boolean {
    const next: Partial<FormState> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    const digits = form.phone.replace(/[^\d]/g, "");
    if (digits.length < 10 || digits.length > 12)
      next.phone = "Please enter a valid phone number (10 digits).";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    const lines = [
      "New enquiry from the website:",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
    ];
    if (form.service) lines.push(`Service required: ${form.service}`);
    if (form.message.trim()) lines.push(`Message: ${form.message.trim()}`);

    // No email backend is configured — open WhatsApp with the enquiry details.
    const url = whatsappLink(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("done");
  }

  const inputClasses =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-dark placeholder:text-slate-400 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {status === "done" ? (
        <div className="flex flex-col items-center gap-4 py-10 text-center">
          <CheckCircle2 size={44} className="text-whatsapp" aria-hidden="true" />
          <h3 className="font-heading text-xl font-bold text-dark">
            Opening WhatsApp with your enquiry…
          </h3>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600">
            If WhatsApp did not open, tap the button below or call us directly on{" "}
            <a href={links.call} className="font-semibold text-primary">
              {business.phoneDisplay}
            </a>
            .
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink(
                `New enquiry from the website:\nName: ${form.name.trim()}\nPhone: ${form.phone.trim()}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Open WhatsApp
            </a>
            <a
              href={links.call}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-dark transition-colors hover:border-primary hover:text-primary"
            >
              <Phone size={18} aria-hidden="true" />
              Call {business.phoneDisplay}
            </a>
          </div>
          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              setStatus("idle");
            }}
            className="text-sm font-medium text-primary hover:underline"
          >
            Send another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium text-dark">
                Name <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="cf-name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClasses}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "cf-name-error" : undefined}
              />
              {errors.name ? (
                <p id="cf-name-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="cf-phone" className="mb-1.5 block text-sm font-medium text-dark">
                Phone Number <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="cf-phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="e.g. 070075 45764"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputClasses}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "cf-phone-error" : undefined}
              />
              {errors.phone ? (
                <p id="cf-phone-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.phone}
                </p>
              ) : null}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="cf-service" className="mb-1.5 block text-sm font-medium text-dark">
                Service Required
              </label>
              <select
                id="cf-service"
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className={inputClasses}
              >
                <option value="">Select a service (optional)</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Buy / Sell / Exchange Phone">Buy / Sell / Exchange Phone</option>
                <option value="Mobile Accessories">Mobile Accessories</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium text-dark">
                Message
              </label>
              <textarea
                id="cf-message"
                rows={4}
                placeholder="Describe the issue or your requirement (optional)"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={inputClasses}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-base font-semibold text-white shadow-sm shadow-whatsapp/30 transition-all hover:bg-whatsapp-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {status === "submitting" ? (
              <Loader2 size={20} className="animate-spin" aria-hidden="true" />
            ) : (
              <MessageCircle size={20} aria-hidden="true" />
            )}
            Send Enquiry via WhatsApp
          </button>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Your enquiry opens in WhatsApp with your details pre-filled — no form
            backend is needed. Prefer to talk? Call{" "}
            <a href={links.call} className="font-semibold text-primary">
              {business.phoneDisplay}
            </a>
            .
          </p>
        </form>
      )}
    </div>
  );
}
