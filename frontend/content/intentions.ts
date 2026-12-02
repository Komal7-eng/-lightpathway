/**
 * "Shop by Intention" section content. Edit wording, images and links here;
 * the component only reads from this file.
 *
 * Rules:
 * - `href` must be a route that exists. Each category links to its own shop
 *   category page, /shop/category/<id>, which is generated from this same list
 *   (see app/shop/category/[slug]/page.tsx), so the two always stay in step.
 * - Describe the intention, never a healing outcome or a medical claim.
 * - No prices, counts or "bestseller" style claims unless they are real.
 */

export type Intention = {
  /** Stable id, used for element ids. */
  id: string;
  title: string;
  /** One short line about the intention (not a product or outcome claim). */
  description: string;
  href: string;
  image: {
    src: string;
    /** Describe what is actually in the photograph. */
    alt: string;
    /** CSS object-position, to choose which part of the photo stays visible. */
    position?: string;
  };
};

export const intentionsSection = {
  eyebrow: "Discover Your Intention",
  heading: "Find What Your Soul Seeks",
  intro:
    "Explore thoughtfully curated spiritual collections inspired by the intentions you want to bring into your life.",
  linkLabel: "Explore",
} as const;

export const intentions: readonly Intention[] = [
  {
    id: "love-relationships",
    title: "Love & Relationships",
    description:
      "Soft, heart-led pieces for self-love, connection and tender beginnings.",
    href: "/shop/category/love-relationships",
    image: {
      src: "/images/crystal_5.png",
      alt: "A wooden bowl of raw rose quartz and amethyst beside polished pink and green tumbled stones, palo santo sticks and a bundle of dried sage on a white wooden table.",
      position: "20% 50%",
    },
  },
  {
    id: "abundance-prosperity",
    title: "Abundance & Prosperity",
    description:
      "Warm, golden-toned pieces to hold intentions of growth, gratitude and plenty.",
    href: "/shop/category/abundance-prosperity",
    image: {
      src: "/images/crystal_4.png",
      alt: "An engraved brass dish filled with polished golden, blue and green stones, surrounded by clear and rose quartz points on weathered wood.",
      position: "50% 50%",
    },
  },
  {
    id: "protection-grounding",
    title: "Protection & Grounding",
    description:
      "Steady, earthy stones for feeling rooted, centred and safe in your own space.",
    href: "/shop/category/protection-grounding",
    image: {
      src: "/images/crystal_2.png",
      alt: "Two cupped hands holding smooth tumbled stones, including lapis lazuli, tiger's eye and rose quartz, above a woven mat beside a small brass incense holder.",
      position: "60% 50%",
    },
  },
  {
    id: "healing-balance",
    title: "Healing & Balance",
    description:
      "Calming pieces for rest, release and finding your centre again.",
    href: "/shop/category/healing-balance",
    image: {
      src: "/images/crystal_3.png",
      alt: "A natural amethyst cluster with pale violet points, photographed close up against a soft, out-of-focus background.",
      position: "50% 60%",
    },
  },
  {
    id: "clarity-spiritual-growth",
    title: "Clarity & Spiritual Growth",
    description:
      "Luminous stones to accompany reflection, intuition and your inner path.",
    href: "/shop/category/clarity-spiritual-growth",
    image: {
      src: "/images/crystal_1.png",
      alt: "A clear quartz cluster glowing in warm light with a sunset sky behind it.",
      position: "50% 55%",
    },
  },
];
