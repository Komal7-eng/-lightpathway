/**
 * Content for the shop pages (/shop, /shop/category/[slug], /shop/[slug]).
 * The categories come from content/intentions.ts; products come from
 * content/products.ts, which is EMPTY until real products are confirmed.
 *
 * Rules:
 * - No invented prices, stock, ratings, sourcing or healing claims.
 * - Checkout is intentionally absent: there is no cart or "buy" button.
 *   Products are enquiry-only (Instagram) until real products, payment and
 *   shipping are configured.
 */
export const shopPage = {
  metaTitle: "Shop",
  metaDescription:
    "Browse the LightPathWay crystal collection by intention: love, abundance, protection, healing and spiritual growth.",
  header: {
    eyebrow: "Crystal Collection",
    title: "Shop",
    intro:
      "Explore thoughtfully curated crystals by the intention you want to bring into your life.",
  },
  categoriesHeading: "Shop by Intention",
  productsHeading: "The Collection",
  empty: {
    title: "Our collection is being prepared",
    text: "Crystals will appear here once they are ready to share. Until then, you are welcome to message us on Instagram with any questions.",
  },
  categoryEmpty: (title: string) =>
    `No crystals are listed under ${title} yet. Please check back soon, or message us on Instagram.`,
  detail: {
    priceFallback: "Enquire on Instagram",
    enquiryLabel: "Enquire on Instagram",
    enquiryNote:
      "Online checkout is not available yet. Message us on Instagram to ask about this piece.",
    backLabel: "Back to Shop",
    chakraLabel: "Chakra association",
  },
} as const;
