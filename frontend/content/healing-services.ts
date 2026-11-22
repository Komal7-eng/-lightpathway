/**
 * "Healing Services" homepage section content. Edit wording and links here;
 * the component only reads from this file.
 *
 * The six titles and descriptions are the owner's own wording.
 *
 * Rules:
 * - `href` must be a route that exists. Individual service pages do not exist
 *   yet, so services point to /healing-services (and Tarot to /tarot-readings).
 *   Change an `href` when a dedicated page is built.
 * - Describe the practice, never an outcome. No medical, guaranteed-healing or
 *   supernatural claims. No prices, testimonials, certifications or results
 *   unless they are real and verified.
 * - `image` is optional. Add a real photograph (with honest alt text) to show
 *   it on that card; without one the card is a typographic panel.
 */

export type HealingService = {
  id: string;
  title: string;
  description: string;
  href: string;
  image?: {
    src: string;
    alt: string;
    position?: string;
  };
};

export const healingServicesSection = {
  eyebrow: "Healing Services",
  heading: "Space to Pause, Reflect and Reconnect",
  intro:
    "Six gentle, intuitive offerings to support reflection, self-connection and your own spiritual path.",
  linkLabel: "Discover",
  note: "These are spiritual and reflective practices. They are not a substitute for medical or psychological care.",
} as const;

export const healingServices: readonly HealingService[] = [
  {
    id: "tarot-intuitive-guidance",
    title: "Tarot & Intuitive Guidance",
    description:
      "Personal readings for reflection, clarity and exploring life's questions.",
    href: "/tarot-readings",
  },
  {
    id: "reiki-energy-healing",
    title: "Reiki & Energy Healing",
    description: "Usui Reiki, Karuna Reiki and Violet Flame Reiki sessions.",
    href: "/healing-services",
  },
  {
    id: "chakra-balancing",
    title: "Chakra Balancing",
    description:
      "Energy-centred sessions focused on grounding and balance.",
    href: "/healing-services",
  },
  {
    id: "akashic-records-reading",
    title: "Akashic Records Reading",
    description:
      "Intuitive spiritual exploration and personal reflection.",
    href: "/healing-services",
  },
  {
    id: "aura-cleansing-protection",
    title: "Aura Cleansing & Protection",
    description:
      "Spiritual cleansing and protection-focused practices.",
    href: "/healing-services",
  },
  {
    id: "inner-child-womb-healing",
    title: "Inner Child & Womb Healing",
    description:
      "Reflective, energy-based sessions focused on self-connection.",
    href: "/healing-services",
  },
];
