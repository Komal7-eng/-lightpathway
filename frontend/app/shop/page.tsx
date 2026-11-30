import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ShopCategories from "@/components/sections/ShopCategories";
import ProductGrid from "@/components/ui/ProductGrid";
import { products } from "@/content/products";
import { shopPage } from "@/content/shop-page";

export const metadata: Metadata = {
  title: shopPage.metaTitle,
  description: shopPage.metaDescription,
};

export default function Page() {
  return (
    <main>
      <PageHeader {...shopPage.header} />
      <ShopCategories />
      <section aria-labelledby="collection-heading" className="container-page pb-24 lg:pb-32">
        <h2 id="collection-heading" className="mb-8 text-[0.72rem] font-bold tracking-[0.2em] text-botanical/80 uppercase">
          {shopPage.productsHeading}
        </h2>
        <ProductGrid products={products} emptyTitle={shopPage.empty.title} emptyText={shopPage.empty.text} />
      </section>
    </main>
  );
}
