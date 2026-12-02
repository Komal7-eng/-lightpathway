/**
 * Confirmed business information, in ONE place. Every page reads from here.
 * Edit a value here and it changes everywhere.
 *
 * Only facts the owner has confirmed belong in this file. Anything not yet
 * decided is marked PENDING and is worded so it neither promises nor denies.
 * Never add: street addresses, UPI IDs, bank details, prices, fixed
 * durations, credentials or outcome claims.
 */
export const business = {
  instagram: {
    handle: "@light.path.way",
    url: "https://www.instagram.com/light.path.way/",
  },

  /** Primary (and currently only) channel for enquiries and bookings. */
  enquiryChannel: "Instagram DM",

  formats: ["Online", "In person"],
  location: {
    inPerson: "Bangalore, India",
    privacy: "Exact location details are shared privately after an enquiry.",
  },
  languages: ["English", "Hindi"],

  pricing: "Enquire for details",
  duration: "Duration varies by service. Please enquire for details.",

  payment: {
    methods: ["UPI", "Bank transfer", "Cash"],
    timing: "Full payment is required before the session.",
    privacy: "Payment details are shared privately during booking.",
  },

  cancellation:
    "Please give at least 24 hours' notice to cancel or reschedule. Requests with less than 24 hours' notice are considered individually.",

  /**
   * PENDING OWNER DECISION: the refund policy has not been decided. This
   * wording must not imply a refund entitlement or a no-refund rule.
   */
  refunds: "Refund details are clarified during booking. Please ask when you enquire.",

  preparation: {
    online:
      "Please find a quiet and comfortable space where you can relax and participate without interruptions.",
  },

  welcome:
    "No prior spiritual experience or particular spiritual belief is required.",

  readingsDisclaimer:
    "Readings offer perspective and intuitive insight. They do not guarantee future events or outcomes.",

  disclaimer:
    "These are spiritual and reflective practices. They are not a substitute for medical or psychological care.",
} as const;

/** "Online or in person · English & Hindi" style summary line. */
export const sessionSummary = `${business.formats.join(" or ").replace("Online or In person", "Online or in person")} · ${business.languages.join(" & ")}`;
