import {
  BatteryCharging,
  Camera,
  Cpu,
  Database,
  Droplets,
  Headphones,
  Mic,
  MonitorSmartphone,
  Settings,
  ShieldCheck,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Longer copy used on the /services page. */
  details: string;
};

export const services: Service[] = [
  {
    slug: "screen-replacement",
    title: "Screen Replacement",
    description: "Broken, cracked or damaged display replacement.",
    details:
      "If your phone has a broken, cracked or unresponsive display, we can replace it with a quality screen so your device looks and works like new again.",
    icon: Smartphone,
  },
  {
    slug: "battery-replacement",
    title: "Battery Replacement",
    description: "Battery replacement for smartphones with poor battery performance.",
    details:
      "If your phone drains fast, switches off suddenly or takes too long to charge, a battery replacement may be all it needs to perform reliably again.",
    icon: BatteryCharging,
  },
  {
    slug: "charging-port-repair",
    title: "Charging Port Repair",
    description: "Fix charging and connectivity issues.",
    details:
      "Loose, blocked or damaged charging ports are repaired so your phone charges properly and connects to cables and accessories without interruption.",
    icon: Wrench,
  },
  {
    slug: "speaker-repair",
    title: "Speaker Repair",
    description: "Resolve low or distorted speaker output.",
    details:
      "Low volume, crackling or completely silent speakers are diagnosed and repaired for clear calls, media and notifications.",
    icon: Headphones,
  },
  {
    slug: "microphone-repair",
    title: "Microphone Repair",
    description: "Fix microphone and voice recording issues.",
    details:
      "If callers cannot hear you or voice recordings are muffled, we inspect and repair the microphone so your phone works clearly again.",
    icon: Mic,
  },
  {
    slug: "camera-repair",
    title: "Camera Repair",
    description: "Repair camera-related hardware issues.",
    details:
      "Blurry, black or malfunctioning cameras are inspected and repaired so you can capture clear photos and videos again.",
    icon: Camera,
  },
  {
    slug: "back-glass-replacement",
    title: "Back Glass Replacement",
    description: "Repair damaged smartphone back glass.",
    details:
      "Cracked or shattered back glass is replaced with quality glass, restoring your phone's finish and protection.",
    icon: ShieldCheck,
  },
  {
    slug: "motherboard-repair",
    title: "Motherboard Repair",
    description: "Professional motherboard-level repair.",
    details:
      "For power, charging, network or display faults at board level, we perform careful motherboard repairs using professional tools and techniques.",
    icon: Cpu,
  },
  {
    slug: "water-damage-repair",
    title: "Water Damage Repair",
    description: "Inspection and repair for liquid-damaged devices.",
    details:
      "Devices exposed to water or other liquids are inspected and treated as early as possible. Bring the phone in quickly — we will check what can be saved and repaired.",
    icon: Droplets,
  },
  {
    slug: "software-repair",
    title: "Software Repair",
    description: "Software troubleshooting, updates and related issues.",
    details:
      "Hanging, restarting, frozen or slow devices often have software problems. We troubleshoot, update and restore software to get your phone running smoothly.",
    icon: Settings,
  },
  {
    slug: "data-recovery",
    title: "Data Recovery",
    description: "Attempt data recovery from supported damaged devices.",
    details:
      "We attempt to recover photos, contacts and other important data from supported damaged devices. Recovery depends on the device condition — enquire for details.",
    icon: Database,
  },
  {
    slug: "phone-setup",
    title: "Phone Setup",
    description: "Device setup and configuration assistance.",
    details:
      "New phone setup, data transfer, account configuration and app assistance — we help you get your device ready to use.",
    icon: MonitorSmartphone,
  },
];
