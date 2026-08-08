import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "whatsapp" | "outline" | "dark" | "white" | "ghost";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-white shadow-sm shadow-primary/30 hover:bg-primary-dark focus-visible:outline-primary",
  whatsapp:
    "bg-whatsapp text-white shadow-sm shadow-whatsapp/30 hover:bg-whatsapp-dark focus-visible:outline-whatsapp",
  outline:
    "border border-slate-300 bg-white text-dark hover:border-primary hover:text-primary focus-visible:outline-primary",
  dark: "bg-dark text-white hover:bg-dark-soft focus-visible:outline-primary",
  white:
    "bg-white text-dark shadow-sm hover:bg-slate-100 focus-visible:outline-white",
  ghost:
    "text-primary hover:bg-primary-light/60 focus-visible:outline-primary",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3.5 py-2 text-sm gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-6 py-3.5 text-base gap-2.5",
};

export type ButtonProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  children,
  className,
  external = false,
  ariaLabel,
}: ButtonProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 active:scale-[0.98]",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
