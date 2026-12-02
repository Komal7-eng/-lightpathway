import { about } from "./about";
import { business } from "./business";

/**
 * Content for the /about page. It expands the approved homepage brand story
 * and reuses its paragraphs, image and values from content/about.ts.
 *
 * This page is about the brand, NOT a personal biography. Do not add founder
 * details, credentials, years of experience, training, lineage, business
 * history or statistics unless they are real and supplied.
 */
export const aboutPage = {
  metaTitle: "About LightPathWay",
  metaDescription:
    "LightPathWay is a welcoming space for spiritual exploration and self-discovery, bringing together crystals, intuitive Tarot guidance and energy-based practices.",
  header: {
    eyebrow: "Our Story",
    title: "About LightPathWay",
    intro: about.heading,
  },

  story: about.paragraphs,
  image: about.image,

  philosophy: {
    eyebrow: "Our Philosophy",
    heading: "Spiritual Wellness, Gently Held",
    paragraphs: [
      "For us, spiritual wellness is about making room: to pause, to reflect and to reconnect with what matters to you. It is personal, and it unfolds at your own pace.",
      `${business.welcome} Whether you are curious or already walking a path, you are welcome here.`,
      business.disclaimer,
    ],
  },

  offer: {
    eyebrow: "What We Offer",
    heading: "Three Ways to Explore",
    items: [
      {
        id: "crystals",
        title: "Crystals",
        text: "A growing collection of crystals presented with care, to explore by intention.",
        link: { label: "Visit the Shop", href: "/shop" },
      },
      {
        id: "guidance",
        title: "Intuitive Guidance",
        text: "Tarot readings offering intuitive guidance and predictive insight, online or in person.",
        link: { label: "Tarot Readings", href: "/tarot-readings" },
      },
      {
        id: "practices",
        title: "Energy-based Practices",
        text: "Six healing services, from Reiki and chakra balancing to Akashic Records readings.",
        link: { label: "Healing Services", href: "/healing-services" },
      },
    ],
  },

  valuesLabel: about.valuesLabel,
  values: about.values,

  closing: {
    heading: "Begin Wherever You Are",
    text: "Have a question about a service, or simply want to say hello? We would love to hear from you.",
    link: { label: "Get in Touch", href: "/contact" },
  },
} as const;
