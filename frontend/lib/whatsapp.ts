import { siteConfig } from "./site";

/**
 * Builds a WhatsApp chat link with a pre-filled message.
 * Returns null if no number is configured, so the UI can hide the button
 * instead of showing a broken one.
 */
export function whatsappLink(message: string): string | null {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
