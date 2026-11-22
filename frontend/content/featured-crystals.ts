/**
 * "Featured Crystals" section content (educational crystal guides).
 *
 * This is NOT a product listing. There are no prices, stock levels, ratings
 * or purchase links because no verified product data exists yet. When real
 * products are added to content/products.ts, this section can be switched to
 * read from there.
 *
 * Rules:
 * - Photos must clearly show the stone named in the guide.
 * - Describe traditional associations only. No healing, medical or outcome
 *   claims, and no sourcing claims ("ethically sourced", "authentic") unless
 *   they are verified.
 */

export type CrystalGuide = {
  id: string;
  name: string;
  /** One or two sentences, framed as tradition, not as fact or treatment. */
  description: string;
  /** Three short words or phrases shown as a list. */
  associations: readonly [string, string, string];
  image: {
    src: string;
    alt: string;
    position?: string;
  };
};

export const featuredCrystalsSection = {
  eyebrow: "Crystal Guides",
  heading: "Featured Crystals",
  intro:
    "A gentle introduction to three well-loved stones and what they are traditionally associated with.",
  associationsLabel: "Traditionally associated with",
  note: "These are traditional and personal associations, not medical advice or a substitute for professional care.",
} as const;

export const crystalGuides: readonly CrystalGuide[] = [
  {
    id: "amethyst",
    name: "Amethyst",
    description:
      "A violet quartz long associated with calm, intuition and quiet spiritual reflection.",
    associations: ["Calm", "Intuition", "Reflection"],
    image: {
      src: "/images/crystal_3.png",
      alt: "A natural amethyst cluster with pale violet points, photographed close up against a soft, out-of-focus background.",
      position: "50% 65%",
    },
  },
  {
    id: "clear-quartz",
    name: "Clear Quartz",
    description:
      "A clear, light-catching quartz traditionally linked with clarity and focus, often chosen to hold an intention.",
    associations: ["Clarity", "Focus", "Intention"],
    image: {
      src: "/images/crystal_1.png",
      alt: "A clear quartz cluster glowing in warm light with a sunset sky behind it.",
      position: "50% 50%",
    },
  },
  {
    id: "rose-quartz",
    name: "Rose Quartz",
    description:
      "A soft pink quartz traditionally associated with self-love, gentleness and open-hearted connection.",
    associations: ["Self-love", "Gentleness", "Connection"],
    image: {
      src: "/images/crystal_5.png",
      alt: "Raw pink rose quartz pieces in a wooden bowl, beside polished tumbled stones, palo santo sticks and dried sage on a white wooden table.",
      position: "10% 50%",
    },
  },
];
