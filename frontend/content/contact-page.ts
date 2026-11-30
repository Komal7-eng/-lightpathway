import { business } from "./business";
import { footer } from "./footer";
import { whatsappLink } from "@/lib/whatsapp";

/**
 * Content for the /contact page. Only confirmed contact information is shown.
 * Email and WhatsApp appear automatically once real values are configured
 * (footer.email.address and NEXT_PUBLIC_WHATSAPP_NUMBER); until then they are
 * simply not shown.
 *
 * There is no website enquiry form: Instagram DM is the working channel. If a
 * form is wanted later, message delivery (for example an email service) must
 * be built first.
 */
export const contactPage = {
  metaTitle: "Contact",
  metaDescription:
    "Enquire about LightPathWay's healing services and Tarot readings by direct message on Instagram. Online and in-person sessions in Bangalore.",
  header: {
    eyebrow: "Get in Touch",
    title: "Contact",
    intro: `The best way to reach us is a direct message on Instagram. All enquiries and bookings are handled through ${business.enquiryChannel}.`,
  },

  enquire: {
    eyebrow: "Instagram",
    heading: "Enquire on Instagram",
    handle: business.instagram.handle,
    text: "Send us a direct message to ask about Tarot readings, healing services and our other offerings, or to begin booking.",
    topicsLabel: "You can ask about",
    topics: ["Tarot readings", "Healing services", "Crystals and other offerings"],
    note: "Please mention the service you are interested in.",
    button: "Message on Instagram",
  },

  /** Confirmed details only. */
  details: [
    { label: "Sessions", value: "Online and in person" },
    { label: "In-person location", value: `${business.location.inPerson}. ${business.location.privacy}` },
    { label: "Languages", value: business.languages.join(" and ") },
    { label: "Pricing", value: business.pricing },
  ] as { label: string; value: string }[],

  /** Optional channels: shown only when real. */
  email: footer.email.address || null,
  whatsapp: whatsappLink("Hello LightPathWay,"),

} as const;
