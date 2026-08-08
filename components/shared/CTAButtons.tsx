import { MapPin, MessageCircle, Phone } from "lucide-react";
import Button, { type ButtonProps } from "./Button";
import { links } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function CTAButtons({
  size = "md",
  className,
  showDirections = true,
  align = "left",
}: {
  size?: ButtonProps["size"];
  className?: string;
  showDirections?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3",
        align === "center" && "justify-center",
        className
      )}
    >
      <Button href={links.call} variant="primary" size={size} ariaLabel="Call Zeeshan Mobile & Repairing Centre">
        <Phone size={size === "lg" ? 20 : 18} aria-hidden="true" />
        Call Now
      </Button>
      <Button href={links.whatsapp} variant="whatsapp" size={size} external ariaLabel="Chat on WhatsApp">
        <MessageCircle size={size === "lg" ? 20 : 18} aria-hidden="true" />
        WhatsApp Us
      </Button>
      {showDirections ? (
        <Button href={links.directions} variant="outline" size={size} external ariaLabel="Get directions on Google Maps">
          <MapPin size={size === "lg" ? 20 : 18} aria-hidden="true" />
          Get Directions
        </Button>
      ) : null}
    </div>
  );
}
