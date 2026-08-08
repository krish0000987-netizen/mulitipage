# Zeeshan Mobile & Repairing Centre — Website

A premium multi-page marketing website for **Zeeshan Mobile & Repairing Centre**
(जीशान मोबाइल & रिपेयरिंग सेंटर), a mobile phone store & repair centre near
Hazratganj, Lucknow, Uttar Pradesh.

Built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4**,
**Framer Motion** and **Lucide icons**. Fully static-rendered, mobile-first and
optimised for local SEO (calls, WhatsApp enquiries, directions and store visits).

## Pages

| Route            | Page                     |
| ---------------- | ------------------------ |
| `/`              | Home                     |
| `/about`         | About Us                 |
| `/services`      | Services                 |
| `/mobile-repair` | Mobile Repair (by brand) |
| `/accessories`   | Accessories              |
| `/buy-sell`      | Buy & Sell Phones        |
| `/gallery`       | Gallery (with lightbox)  |
| `/reviews`       | Reviews                  |
| `/faq`           | FAQ (accordion + schema) |
| `/contact`       | Contact (form + map)     |

Also included: `sitemap.xml`, `robots.txt`, per-page metadata (title, description,
canonical, Open Graph, Twitter), and Schema.org structured data
(`LocalBusiness` + `MobilePhoneStore`, `FAQPage`, `BreadcrumbList`).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## How to customise

Everything important lives in a few central files:

- **`lib/site.ts`** — business name, phone, WhatsApp number, address, hours,
  rating, reviews, links, and the site URL used for canonical URLs / sitemap.
- **`lib/images.ts`** — all photography (hero, services, about, gallery). Images
  are representative **Pexels** stock photos (free commercial licence). To publish
  real shop photos, replace any entry here — the whole site updates automatically.
- **`lib/services.ts`** — the 12 repair services (title, description, icon).
- **`lib/brands.ts`** — brands repaired and per-brand services.
- **`lib/faqs.ts`** — FAQ questions/answers (drives both the UI and FAQ schema).
- **`lib/nav.ts`** — header/footer navigation links.
- **`lib/seo.ts`** — per-page metadata builder and JSON-LD schema builders.

Before going live:

1. Set the real domain in `lib/site.ts` (`siteUrl`).
2. (Optional) Set `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` in `.env.local` to use the
   official Maps Embed API. Without it, a keyless Google Maps embed is used.
3. Swap stock photos for real shop photos in `lib/images.ts` if desired.

## Honesty rules baked in

- Only the provided Google rating (5.0, 2 reviews) and the two real reviews are
  shown — no invented reviews, prices, inventory, certifications or experience.
- The site clearly states it is an independent repair centre (no brand
  authorisation implied) and that images are representative stock photos.
- The enquiry form has no backend — it opens WhatsApp with the entered details,
  so it works immediately without any email/service configuration.
