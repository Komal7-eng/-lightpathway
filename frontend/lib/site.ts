/**
 * Central site settings. Change brand details here, once.
 * Nothing in this file is a business claim: add real details when you have them.
 */
export const siteConfig = {
  name: "LightPathWay",
  url: "https://lightpathway.in",
  // Set in .env.local (see .env.example). Empty until you provide it.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Healing Services", href: "/healing-services" },
  { label: "Tarot Readings", href: "/tarot-readings" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];
