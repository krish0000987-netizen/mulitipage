import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StarRating({
  rating = 5,
  size = 18,
  className,
  label,
}: {
  rating?: number;
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <span
      className={cn("inline-flex items-center", className)}
      role="img"
      aria-label={label ?? `${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={
            i < Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "fill-slate-200 text-slate-200"
          }
          aria-hidden="true"
        />
      ))}
    </span>
  );
}
