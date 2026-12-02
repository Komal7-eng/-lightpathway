/**
 * "WhatsApp call-to-action" homepage section wording.
 *
 * The phone number is NOT stored here. It comes from
 * NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local (see .env.example), digits with
 * the country code, e.g. 91XXXXXXXXXX. While no number is configured, this
 * whole section stays hidden: no heading, no button, no dead link.
 */
export const whatsappCta = {
  eyebrow: "Connect with Us",
  heading: "Begin with a Conversation",
  text: "Message us on WhatsApp to ask about readings, healing sessions or the boutique. We would love to hear from you.",
  buttonLabel: "Message on WhatsApp",
  /** Pre-filled in the chat when someone taps the button. */
  message: "Hello LightPathWay, I would like to know more.",
} as const;
