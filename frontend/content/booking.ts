import { business } from "./business";

/**
 * Booking steps and FAQ shared by the Healing Services and Tarot Readings
 * pages. All facts come from content/business.ts.
 */

export const bookingSection = {
  eyebrow: "Booking",
  heading: "How Booking Works",
  steps: [
    {
      title: "Message us on Instagram",
      text: `Send a direct message to ${business.instagram.handle} with the service you are interested in. All enquiries and bookings are handled through ${business.enquiryChannel}.`,
    },
    {
      title: "Choose your session",
      text: "We will confirm availability, and whether you would like an online or in-person session.",
    },
    {
      title: "Confirm and pay",
      text: `${business.payment.timing} ${business.payment.privacy}`,
    },
    {
      title: "Attend your session",
      text: `Online: ${business.preparation.online} In person: sessions are held in ${business.location.inPerson}. ${business.location.privacy}`,
    },
  ],
  goodToKnowLabel: "Good to know",
  goodToKnow: [
    { label: "Formats", value: "Online and in person" },
    { label: "In-person location", value: `${business.location.inPerson}. ${business.location.privacy}` },
    { label: "Languages", value: business.languages.join(" and ") },
    { label: "Pricing", value: business.pricing },
    { label: "Duration", value: business.duration },
    { label: "Payment", value: `${business.payment.methods.join(", ")}. ${business.payment.timing}` },
    { label: "Cancellation and rescheduling", value: business.cancellation },
  ],
} as const;

export type Faq = {
  id: string;
  question: string;
  answer: string;
  /** Adds an "Enquire on Instagram" link under the answer. */
  instagramLink?: boolean;
};

export const faqSection = {
  eyebrow: "Questions",
  heading: "Frequently Asked Questions",
} as const;

export const faqs: readonly Faq[] = [
  {
    id: "experience",
    question: "Do I need prior spiritual experience?",
    answer: `No. ${business.welcome} Everyone is welcome.`,
  },
  {
    id: "formats",
    question: "Are sessions available online and in person?",
    answer: "Yes. Both online and in-person sessions are available.",
  },
  {
    id: "location",
    question: "Where are in-person sessions conducted?",
    answer: `In-person sessions are held in ${business.location.inPerson}. ${business.location.privacy}`,
  },
  {
    id: "book",
    question: "How do I book a session?",
    answer: `Send a direct message to ${business.instagram.handle} on Instagram. All enquiries and bookings are handled through ${business.enquiryChannel}.`,
    instagramLink: true,
  },
  {
    id: "duration",
    question: "How long does a session last?",
    answer: business.duration,
  },
  {
    id: "payment-methods",
    question: "What are the accepted payment methods?",
    answer: `We accept ${business.payment.methods.join(", ")}. ${business.payment.privacy}`,
  },
  {
    id: "payment-timing",
    question: "When is payment required?",
    answer: business.payment.timing,
  },
  {
    id: "cancellation",
    question: "What is the cancellation and rescheduling policy?",
    answer: business.cancellation,
  },
  {
    id: "refunds",
    question: "Are refunds available?",
    answer: business.refunds,
  },
  {
    id: "languages",
    question: "Are sessions available in English and Hindi?",
    answer: "Yes. Sessions are available in English and Hindi.",
  },
  {
    id: "prepare-online",
    question: "What should I prepare for an online session?",
    answer: business.preparation.online,
  },
  {
    id: "future-directions",
    question: "Can Tarot and Akashic readings explore possible future directions?",
    answer: `Yes, alongside your questions, your current circumstances and intuitive and spiritual insights. ${business.readingsDisclaimer} They are not absolute promises about relationships, marriage, employment, finances or health.`,
  },
  {
    id: "guarantee",
    question: "Will a reading tell me exactly what will happen?",
    answer: `No. ${business.readingsDisclaimer} They are not absolute promises about relationships, marriage, employment, finances or health.`,
  },
];

/** Pick FAQs by id, in the order given. */
export function pickFaqs(ids: readonly string[]): Faq[] {
  return ids.flatMap((id) => faqs.filter((f) => f.id === id));
}

/** Closing "enquire" band used at the bottom of service pages. */
export const enquiryBand = {
  eyebrow: "Enquire",
  heading: "Begin with a Message",
  text: `Send us a direct message on Instagram to ask about a service or a reading. We would love to hear from you.`,
  buttonLabel: "Enquire on Instagram",
} as const;
