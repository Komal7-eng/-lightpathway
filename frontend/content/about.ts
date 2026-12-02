/**
 * "About LightPathWay" homepage section content. Edit wording here; the
 * component only reads from this file.
 *
 * This section is about the brand, not a founder biography. Rules:
 * - No founder details, credentials, years of experience, training, lineage,
 *   testimonials or business history unless they are real and supplied.
 * - Images must be real photographs that suit the section. Honest alt text.
 */

export const about = {
  eyebrow: "About LightPathWay",
  heading: "A Space for Light, Balance & Inner Discovery",
  paragraphs: [
    "LightPathWay was created as a welcoming space for those drawn to spiritual exploration, self-discovery and a more mindful connection with themselves.",
    "Bringing together the world of crystals, intuitive Tarot guidance and energy-based practices, we offer thoughtfully presented experiences and spiritual resources to accompany you on your personal journey.",
    "We believe every path is unique. Our intention is to create a space where you can pause, reflect, explore and reconnect with what matters to you.",
  ],
  image: {
    src: "/images/crystal_2.png",
    alt: "Two cupped hands holding smooth tumbled stones, including lapis lazuli, tiger's eye and rose quartz, above a woven mat beside a small brass incense holder.",
    position: "58% 50%",
  },
  valuesLabel: "Our Values",
  values: [
    {
      id: "mindful-discovery",
      title: "Mindful Discovery",
      description:
        "Encouraging curiosity, reflection and personal exploration.",
    },
    {
      id: "holistic-connection",
      title: "Holistic Connection",
      description:
        "Bringing together crystals, intuitive guidance and spiritual practices.",
    },
    {
      id: "your-unique-journey",
      title: "Your Unique Journey",
      description:
        "Respecting that everyone's spiritual path is different.",
    },
  ],
} as const;
