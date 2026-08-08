/**
 * Brands serviced at the centre. We are an independent repair shop —
 * this list does not imply any official brand authorisation.
 */
export const brands = [
  "Apple iPhone",
  "Samsung",
  "OnePlus",
  "Vivo",
  "Oppo",
  "Realme",
  "Xiaomi",
  "Motorola",
  "Google Pixel",
  "Nothing",
] as const;

/** Services offered per brand. */
export const brandServices = [
  "Display Repair",
  "Battery Replacement",
  "Charging Repair",
  "Camera Repair",
  "Speaker Repair",
  "Microphone Repair",
  "Software Support",
  "Motherboard Repair",
] as const;
