import { ChevronRight } from "lucide-react";
import Link from "next/link";
import CTAButtons from "./CTAButtons";
import { cn } from "@/lib/utils";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  crumb,
  actions = true,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** Breadcrumb trail, e.g. ["Home", "Services"] */
  crumb: string[];
  actions?: boolean;
  className?: string;
}) {
  return (
    <section className={cn("bg-glow border-b border-slate-100 bg-surface", className)}>
      <div className="container-x py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
            <li>
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
            </li>
            {crumb.map((c, i) => (
              <li key={c} className="flex items-center gap-1.5">
                <ChevronRight size={14} aria-hidden="true" className="text-slate-300" />
                <span
                  className={
                    i === crumb.length - 1 ? "font-medium text-dark" : "text-slate-500"
                  }
                  aria-current={i === crumb.length - 1 ? "page" : undefined}
                >
                  {c}
                </span>
              </li>
            ))}
          </ol>
        </nav>

        {eyebrow ? (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-3xl text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {subtitle}
          </p>
        ) : null}
        {actions ? <CTAButtons className="mt-7" /> : null}
      </div>
    </section>
  );
}
