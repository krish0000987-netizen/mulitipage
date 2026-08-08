/**
 * Centralised image configuration.
 *
 * All photography on the site is sourced from Pexels (free license,
 * commercial use allowed, no attribution required). These are representative
 * stock photos — they are NOT actual photos of the shop.
 *
 * To replace any image with a real photo of the business, just swap the
 * `id` (and optionally the crop) — the rest of the site updates automatically.
 */

const px = (id: number, w: number, h?: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}${
    h ? `&h=${h}&fit=crop` : ""
  }`;

export type SiteImage = {
  src: string;
  alt: string;
};

/** Hero image — technician repairing a smartphone. */
export const heroImage: SiteImage = {
  src: px(6754839, 1000, 1200),
  alt: "Mobile repair technician repairing a smartphone in a professional repair shop",
};

/** Social-share (Open Graph) image — landscape crop of the hero photo. */
export const ogImage: SiteImage = {
  src: px(6754839, 1200, 630),
  alt: "Mobile repair technician repairing a smartphone — Zeeshan Mobile & Repairing Centre",
};

/** About page main image. */
export const aboutImage: SiteImage = {
  src: px(37688152, 1200, 900),
  alt: "Technician fixing a smartphone in a modern electronics workshop",
};

/** Buy & Sell page image. */
export const buySellImage: SiteImage = {
  src: px(12741836, 1200, 800),
  alt: "Technician repairing a smartphone circuit board with a soldering iron",
};

/** Accessories page banner image. */
export const accessoriesImage: SiteImage = {
  src: px(10104850, 1200, 700),
  alt: "Wireless earbuds and smartphone accessories on display",
};

/** Contact / visit-us image. */
export const contactImage: SiteImage = {
  src: px(11077404, 1000, 750),
  alt: "Staff member assisting a customer at a mobile phone store counter",
};

export type ServiceImage = SiteImage & { slug: string };

/** One image per repair service — keep the slug in sync with lib/services.ts. */
export const serviceImages: Record<string, SiteImage> = {
  "screen-replacement": {
    src: px(11921157, 900, 700),
    alt: "Smartphone with a cracked screen waiting for screen replacement",
  },
  "battery-replacement": {
    src: px(32942100, 900, 700),
    alt: "Open smartphone with repair tools laid out for battery replacement",
  },
  "charging-port-repair": {
    src: px(4195332, 900, 700),
    alt: "Close-up of a smartphone charging port and USB connector",
  },
  "speaker-repair": {
    src: px(13625784, 900, 700),
    alt: "Technician repairing a phone on a workbench",
  },
  "microphone-repair": {
    src: px(6755092, 900, 700),
    alt: "Technician working on a smartphone under a microscope",
  },
  "camera-repair": {
    src: px(33307531, 900, 700),
    alt: "Close-up of smartphone camera lenses",
  },
  "back-glass-replacement": {
    src: px(31862950, 900, 700),
    alt: "Disassembled smartphone on a repair workbench with tools",
  },
  "motherboard-repair": {
    src: px(6755066, 900, 700),
    alt: "Technician repairing a smartphone circuit board under a microscope",
  },
  "water-damage-repair": {
    src: px(8481931, 900, 700),
    alt: "Smartphone submerged in water illustrating water damage",
  },
  "software-repair": {
    src: px(544900, 900, 700),
    alt: "Smartphone showing software recovery mode during troubleshooting",
  },
  "data-recovery": {
    src: px(27691024, 900, 700),
    alt: "Data storage devices used for data recovery work",
  },
  "phone-setup": {
    src: px(9130508, 900, 700),
    alt: "Hands setting up a smartphone with wireless accessories",
  },
};

export type GalleryCategory =
  | "Shop Interior"
  | "Repair Work"
  | "Technician"
  | "Smartphones"
  | "Accessories"
  | "Repair Tools"
  | "Customer Service"
  | "Mobile Components";

export type GalleryImage = {
  src: string;
  alt: string;
  category: GalleryCategory;
};

/**
 * Gallery images (representative stock photos).
 * Drop a real shop photo in place of any entry to publish actual photos.
 */
export const galleryImages: GalleryImage[] = [
  { src: px(11297769, 900, 700), alt: "Interior of a mobile store with phones on display", category: "Shop Interior" },
  { src: px(11077404, 900, 700), alt: "Customer being served at a mobile store counter", category: "Customer Service" },
  { src: px(37688152, 900, 700), alt: "Technician repairing a smartphone at a workbench", category: "Technician" },
  { src: px(35157345, 900, 700), alt: "Technician repairing a phone circuit board with a microscope", category: "Technician" },
  { src: px(6755075, 900, 700), alt: "Hand fixing a smartphone with a precision screwdriver", category: "Repair Work" },
  { src: px(6754837, 900, 700), alt: "Technician using a soldering tool during phone repair", category: "Repair Tools" },
  { src: px(31884550, 900, 700), alt: "Smartphone with a damaged screen on a repair mat", category: "Repair Work" },
  { src: px(12863114, 900, 700), alt: "Close-up of circuit board repair under a microscope", category: "Repair Tools" },
  { src: px(12741836, 900, 700), alt: "Hand soldering a smartphone circuit board", category: "Repair Tools" },
  { src: px(37426135, 900, 700), alt: "Technician soldering a circuit board in a lab", category: "Mobile Components" },
  { src: px(6755056, 900, 700), alt: "Examining smartphone components under a microscope", category: "Mobile Components" },
  { src: px(12738913, 900, 700), alt: "Camera lens components and repair screws on a workbench", category: "Mobile Components" },
  { src: px(15678381, 900, 700), alt: "Smartphone in a blue protective case", category: "Smartphones" },
  { src: px(63690, 900, 700), alt: "Smartphone with SIM card and memory card", category: "Smartphones" },
  { src: px(19987743, 900, 700), alt: "Smartphone with a designer phone case on a stand", category: "Smartphones" },
  { src: px(10104833, 900, 700), alt: "Wireless earbuds placed on a smartphone", category: "Smartphones" },
  { src: px(10104844, 900, 700), alt: "Wireless earphones beside a smartphone", category: "Accessories" },
  { src: px(10104822, 900, 700), alt: "Black earphones beside a white smartphone", category: "Accessories" },
  { src: px(10104850, 900, 700), alt: "Hand holding a wireless earbuds case", category: "Accessories" },
  { src: px(914915, 900, 700), alt: "Close-up of a white USB charging cable", category: "Accessories" },
  { src: px(7742507, 900, 700), alt: "Hand holding a tempered glass screen protector", category: "Accessories" },
  { src: px(374056, 900, 700), alt: "Hand reaching for a wireless Bluetooth speaker", category: "Accessories" },
  { src: px(5208777, 900, 700), alt: "Smartphone charging from a portable power bank", category: "Accessories" },
  { src: px(25450654, 900, 700), alt: "Bluetooth speaker, smartwatch and wireless accessories", category: "Accessories" },
  { src: px(14706040, 900, 700), alt: "Smartphone charging from a power bank on a desk", category: "Accessories" },
];
