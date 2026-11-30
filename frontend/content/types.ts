export type Product = {
  slug: string;
  name: string;
  /** Path under /public, e.g. "/images/crystal_1.png" */
  image: string;
  imageAlt: string;
  description: string;
  chakra?: string;
  /** Intention ids from content/intentions.ts this product belongs to. */
  intentions?: string[];
  /** Price in INR. Leave undefined to show "Enquire on Instagram". */
  priceInr?: number;
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
};

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date, e.g. "2026-12-01" */
  publishedAt: string;
  /** Article text, one string per paragraph. */
  body?: string[];
};
