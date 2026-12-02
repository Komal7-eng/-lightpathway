import { business } from "./business";

/**
 * Content for the /tarot-readings page. Shared facts (formats, languages,
 * pricing, payment, cancellation) come from content/business.ts, and the
 * booking steps and FAQ come from content/booking.ts.
 *
 * Rules:
 * - Readings never guarantee future events or outcomes, and make no absolute
 *   promises about relationships, marriage, employment, finances or health.
 * - Do not invent decks, spreads, techniques, credentials or results. Add
 *   them only when the owner supplies them.
 * - NOTE: the "reading process" below is a draft built only from the owner's
 *   confirmed brief. Replace it with the real process when supplied.
 */
export const tarotPage = {
  metaTitle: "Tarot Readings",
  metaDescription:
    "Personal Tarot readings offering intuitive guidance and predictive insight, online and in person in Bangalore. Readings offer perspective and do not guarantee outcomes.",
  header: {
    eyebrow: "Intuitive Guidance",
    title: "Tarot Readings",
    intro: `Personal readings for reflection, clarity and exploring life's questions. ${business.welcome}`,
  },

  approaches: [
    {
      id: "intuitive-guidance",
      title: "Intuitive Guidance",
      text: "Explore your questions and current circumstances through intuitive and spiritual insight, as a space for reflection and clarity.",
    },
    {
      id: "predictive-readings",
      title: "Predictive Readings",
      text: "Look at possible future directions alongside your questions and current circumstances. Predictive readings offer perspective on what may unfold, not a fixed outcome.",
    },
  ],

  explore: {
    label: "You can explore",
    items: [
      "Your questions",
      "Your current circumstances",
      "Possible future directions",
      "Intuitive and spiritual insights",
    ],
  },

  process: {
    eyebrow: "The Reading",
    heading: "How a Reading Works",
    steps: [
      {
        title: "Book your session",
        text: "Message us on Instagram and choose an online or in-person session. The booking details are set out below.",
      },
      {
        title: "Share what you would like to explore",
        text: "A question, a situation or an area of life. You do not need prior experience or any particular belief.",
      },
      {
        title: "Your reading",
        text: "Your reading explores your questions, current circumstances, possible future directions and intuitive and spiritual insights.",
      },
    ],
  },

  careful: {
    label: "A note on readings",
    text: `${business.readingsDisclaimer} They are not absolute promises about relationships, marriage, employment, finances or health.`,
  },

  moreServices: { label: "Explore all healing services", href: "/healing-services" },

  faqIds: [
    "guarantee",
    "future-directions",
    "experience",
    "formats",
    "book",
    "duration",
    "languages",
    "prepare-online",
    "payment-methods",
    "payment-timing",
    "cancellation",
    "refunds",
  ] as const,

  note: business.disclaimer,
} as const;
