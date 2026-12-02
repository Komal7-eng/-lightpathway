/**
 * Content for the Journal pages. Articles live in content/posts.ts, which is
 * EMPTY until genuine articles exist. No sample or placeholder articles.
 * To publish, add a post (slug, title, excerpt, publishedAt, body paragraphs).
 */
export const journalPage = {
  metaTitle: "The Journal",
  metaDescription:
    "Reflections and writing on crystals, Tarot, energy practices and spiritual wellness from LightPathWay.",
  header: {
    eyebrow: "Spiritual Journal",
    title: "The Journal",
    intro: "Reflections on crystals, intuitive guidance and spiritual wellness.",
  },
  empty: {
    title: "The Journal is opening soon",
    text: "Articles will appear here once they are published.",
  },
  backLabel: "Back to the Journal",
} as const;
