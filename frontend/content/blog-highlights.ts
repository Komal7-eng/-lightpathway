/**
 * "Blog Highlights" homepage section wording.
 *
 * The posts themselves live in content/posts.ts. While that list is empty,
 * this whole section stays hidden on the site: no heading, no placeholder.
 * It shows the newest posts automatically once real ones are added there.
 *
 * Rules:
 * - Add only real posts you have written. No sample or filler articles.
 * - Individual post pages (/journal/<slug>) do not exist yet, so the post
 *   cards are not links. Only the "View the Journal" link is shown, and it
 *   points to the existing /journal page. When post pages are built, the
 *   cards can be turned into links.
 */
export const blogHighlights = {
  eyebrow: "From the Journal",
  heading: "Reflections & Guidance",
  linkLabel: "View the Journal",
  linkHref: "/journal",
  /** How many of the newest posts to show. */
  count: 3,
} as const;
