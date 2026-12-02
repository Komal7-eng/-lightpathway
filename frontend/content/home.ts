/**
 * Homepage copy. Edit wording here; components read from this file.
 * Rule: no statistics, ratings, prices or sourcing claims unless they are real.
 */
export const hero = {
  eyebrow: "LightPathWay",
  headline: "Walk your path in light.",
  intro:
    "A spiritual wellness boutique for crystals, intuitive Tarot guidance and Reiki-led energy healing, made to help you slow down, reconnect and move forward with clarity.",
  primaryCta: { label: "Explore the Boutique", href: "/shop" },
  secondaryCta: { label: "Discover Healing", href: "/healing-services" },
  mainImage: {
    src: "/images/hero-crystal.png",
    alt: "A marble tray of natural crystals, including clear quartz, amethyst, rose quartz, citrine and black tourmaline, in soft sunlight beside green leaves.",
  },
  insetImage: {
    src: "/images/crystal_1.png",
    alt: "A cluster of clear quartz crystals glowing in warm sunset light.",
  },
} as const;
