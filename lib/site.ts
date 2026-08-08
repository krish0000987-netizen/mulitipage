/**
 * Centralised business information for Zeeshan Mobile & Repairing Centre.
 * Update this single file to change contact details, hours, reviews, etc.
 */

export type Review = {
  name: string;
  rating: number;
  text: string;
};

export type Business = {
  name: string;
  nameHindi: string;
  tagline: string;
  category: string;
  description: string;
  phoneDisplay: string;
  phoneRaw: string;
  phoneHref: string;
  whatsappNumber: string;
  address: {
    line1: string;
    line2: string;
    line3: string;
    city: string;
    state: string;
    pin: string;
  };
  plusCode: string;
  area: string;
  hours: { label: string; time: string };
  rating: { value: number; count: number };
  reviews: Review[];
};

export const business: Business = {
  name: "Zeeshan Mobile & Repairing Centre",
  nameHindi: "जीशान मोबाइल & रिपेयरिंग सेंटर",
  tagline: "Mobile Phone Store & Repair Centre",
  category: "Mobile Phone Store & Mobile Phone Repair Shop",
  description:
    "Zeeshan Mobile & Repairing Centre is a mobile phone store and repair centre near Hazratganj, Lucknow, offering smartphone repair services, mobile accessories and phone buying & selling assistance.",

  /** Display number and click-to-call number (India country code). */
  phoneDisplay: "070075 45764",
  phoneRaw: "07007545764",
  phoneHref: "tel:+917007545764",

  /** WhatsApp number with country code (no +, no spaces). */
  whatsappNumber: "917007545764",

  address: {
    line1: "Shriram Tower",
    line2: "Hazratganj Road",
    line3: "Near Shakti Bhawan",
    city: "Lucknow",
    state: "Uttar Pradesh",
    pin: "226018",
  },
  plusCode: "VW7F+MJ Lucknow, Uttar Pradesh",
  area: "Near Hazratganj, Lucknow",

  hours: {
    label: "Open Daily",
    time: "10:00 AM – 9:00 PM",
  },

  rating: {
    value: 5.0,
    count: 2,
  },

  /** Primary Google review shown on the site. */
  reviews: [
    {
      name: "Rizwan Ahmad",
      rating: 5,
      text: "Excellent experience nice technician I m satisfied with service",
    },
    {
      name: "Mohd Osama",
      rating: 5,
      text: "",
    },
  ],
};

/** Full single-line postal address. */
export const fullAddress = `${business.address.line1}, ${business.address.line2}, ${business.address.line3}, ${business.address.city}, ${business.address.state} ${business.address.pin}`;

/**
 * The site's public URL. Replace with the real domain before going live —
 * it is used for canonical URLs, sitemap.xml and structured data.
 */
export const siteUrl = "https://zeeshanmobilecentre.in";

/** Query used for map embeds — the user-provided plus code plus city. */
export const plusCodeQuery = "VW7F+MJ Lucknow";

/** Google Maps link for directions to the shop (address-based, no invented coordinates). */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${fullAddress}, India`
)}`;

/** Google Maps link to view/open the business location. */
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${business.name}, ${fullAddress}, India`
)}`;

/** Pre-filled WhatsApp chat link. */
export function whatsappLink(message?: string): string {
  const text = message ?? "Hello, I would like to enquire about mobile repair services.";
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** Default enquiry message used by most WhatsApp CTAs. */
export const defaultWhatsAppMessage = "Hello, I would like to enquire about mobile repair services.";

/** Convenience links used across CTAs. */
export const links = {
  call: business.phoneHref,
  whatsapp: whatsappLink(),
  directions: directionsUrl,
  maps: mapsUrl,
};
