import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import { business, siteUrl } from "@/lib/site";
import { ogImage } from "@/lib/images";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Zeeshan Mobile & Repairing Centre | Mobile Repair & Store in Lucknow",
    template: `%s | ${business.name}`,
  },
  description:
    "Zeeshan Mobile & Repairing Centre — mobile phone repair shop & store near Hazratganj, Lucknow. Screen replacement, battery replacement & more. Open daily 10 AM – 9 PM. Call 070075 45764.",
  keywords: [
    "mobile repair shop in Lucknow",
    "mobile repair near Hazratganj",
    "mobile phone repair Lucknow",
    "phone repair Lucknow",
    "screen replacement Lucknow",
    "battery replacement Lucknow",
    "iPhone repair Lucknow",
    "Samsung repair Lucknow",
    "mobile accessories Lucknow",
    "mobile shop Lucknow",
    "mobile repair near Shakti Bhawan",
  ],
  openGraph: {
    siteName: business.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: ogImage.src, width: 1200, height: 630, alt: business.name }],
  },
};

export const viewport: Viewport = {
  themeColor: "#2563EB",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
