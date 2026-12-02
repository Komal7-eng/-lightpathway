import { siteConfig } from "@/lib/site";

/**
 * Footer content. Edit wording, links and contact details here.
 *
 * Contact details are real-or-empty: nothing is invented. While a value is
 * empty, nothing is shown for it. Once a value is filled in, it appears as a
 * working link automatically.
 *
 * - WhatsApp: set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local (see .env.example),
 *   with the country code, e.g. 91XXXXXXXXXX. It is read from lib/site.ts.
 * - Email: set `email` below, e.g. "hello@example.com".
 */
export const footer = {
  brand: siteConfig.name,
  tagline:
    "A spiritual wellness boutique and guidance space for crystals, Tarot, Reiki and holistic spiritual practices.",

  exploreLabel: "Explore",
  links: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Healing Services", href: "/healing-services" },
    { label: "Tarot Readings", href: "/tarot-readings" },
    { label: "About", href: "/about" },
    { label: "Journal", href: "/journal" },
    { label: "Contact", href: "/contact" },
  ],

  connectLabel: "Connect",
  instagram: {
    handle: "@light.path.way",
    href: "https://www.instagram.com/light.path.way/",
  },
  whatsapp: {
    /** Digits as entered in .env.local. Empty until provided. */
    number: siteConfig.whatsappNumber,
    message: "Hello LightPathWay,",
  },
  email: {
    /** Fill in a real address to show it. Empty until provided. */
    address: "",
  },

  legal: "All rights reserved.",
} as const;
