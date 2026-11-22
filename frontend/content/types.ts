export type Product = {
  slug: string;
  name: string;
  /** Path under /public, e.g. "/images/crystal_1.png" */
  image: string;
  imageAlt: string;
  description: string;
  chakra?: string;
  /** Price in INR. Leave undefined to show "Enquire on WhatsApp". */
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
};
