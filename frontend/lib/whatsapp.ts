import { siteConfig } from "./site";

/**
 * A number is rejected when it is not 10-15 digits long, or has 8+ identical
 * digits in a row (such as 0000000000), which are typical dummy values.
 */
function isPlausibleNumber(digits: string): boolean {
  return digits.length >= 10 && digits.length <= 15 && !/(\d)\1{7,}/.test(digits);
}

/**
 * Builds a WhatsApp chat link with a pre-filled message.
 * Returns null if no plausible number is configured, so the UI can hide the
 * button instead of showing a broken one.
 */
export function whatsappLink(message: string): string | null {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!isPlausibleNumber(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
