import { business, sessionSummary } from "./business";

/**
 * Content for the full /healing-services page.
 *
 * The six service titles and approved one-line descriptions are NOT repeated
 * here: they come from content/healing-services.ts (the same wording used on
 * the homepage), so there is one place to edit them. This file holds what is
 * specific to the page. Shared facts (formats, languages, pricing, payment,
 * cancellation) come from content/business.ts.
 *
 * Rules:
 * - No prices, fixed durations, testimonials, certifications or results.
 * - No medical, guaranteed-healing or supernatural claims.
 * - Do not invent explanations of techniques. Add them only when supplied.
 * - `moreLinks` may only point to routes that exist.
 */

export type ServiceExtra = {
  /** Extra paragraph under the approved one-line description. */
  extra?: string;
  /** A plain list (for example Reiki modalities), with no explanations. */
  includes?: { label: string; items: readonly string[] };
  /** A short care note for a sensitive service. */
  care?: string;
};

export const healingServicesPage = {
  metaTitle: "Healing Services",
  metaDescription:
    "Tarot and intuitive guidance, Reiki and energy healing, chakra balancing, Akashic Records readings, aura cleansing and protection, and inner child and womb healing at LightPathWay. Online and in person in Bangalore.",
  header: {
    eyebrow: "Our Services",
    title: "Healing Services",
    intro: `Six gentle, intuitive offerings to support reflection, self-connection and your own spiritual path. ${business.welcome}`,
  },

  /** One line shown under every service. */
  metaLine: `${sessionSummary} · Pricing: ${business.pricing}`,
  enquiryNote: (title: string) => `Mention ${title} in your message.`,

  /** Optional extra link per service id, only where a dedicated page exists. */
  moreLinks: {
    "tarot-intuitive-guidance": {
      label: "Explore Tarot Readings",
      href: "/tarot-readings",
    },
  } as Record<string, { label: string; href: string }>,

  details: {
    "tarot-intuitive-guidance": {
      extra: `Bring a question or a situation you would like to explore. Readings combine intuitive guidance with predictive insight, and may look at your questions, your current circumstances and possible future directions. ${business.readingsDisclaimer}`,
    },
    "reiki-energy-healing": {
      includes: {
        label: "Offered as",
        items: ["Usui Reiki", "Karuna Reiki", "Violet Flame Reiki"],
      },
    },
    "akashic-records-reading": {
      extra: `Akashic Records readings may also look at your questions, current circumstances and possible future directions, alongside intuitive and spiritual insight. ${business.readingsDisclaimer}`,
    },
    "inner-child-womb-healing": {
      care: business.disclaimer,
    },
  } as Record<string, ServiceExtra>,

  /** FAQ ids shown on this page (see content/booking.ts). */
  faqIds: [
    "experience",
    "formats",
    "location",
    "book",
    "duration",
    "payment-methods",
    "payment-timing",
    "cancellation",
    "refunds",
    "languages",
    "prepare-online",
    "future-directions",
  ] as const,

  note: business.disclaimer,
} as const;
