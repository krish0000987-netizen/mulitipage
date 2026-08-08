import { BadgeCheck, Quote } from "lucide-react";
import StarRating from "./StarRating";
import { cn } from "@/lib/utils";

export default function ReviewCard({
  name,
  rating = 5,
  text,
  className,
}: {
  name: string;
  rating?: number;
  text?: string;
  className?: string;
}) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <figure
      className={cn(
        "flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-light font-heading text-sm font-bold text-primary"
        >
          {initials}
        </span>
        <div className="min-w-0">
          <figcaption className="flex items-center gap-1.5 font-semibold text-dark">
            {name}
            <BadgeCheck size={16} className="text-primary" aria-label="Verified reviewer" />
          </figcaption>
          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            <StarRating rating={rating} size={13} />
            Google Review
          </p>
        </div>
      </div>
      {text ? (
        <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
          <Quote size={16} className="mb-1 text-slate-300" aria-hidden="true" />
          {text}
        </blockquote>
      ) : (
        <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-500">
          Left a 5-star rating on Google.
        </p>
      )}
    </figure>
  );
}
