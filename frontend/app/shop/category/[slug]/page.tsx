import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import ProductGrid from "@/components/ui/ProductGrid";
import { intentions } from "@/content/intentions";
import { products } from "@/content/products";
import { shopPage } from "@/content/shop-page";

export const dynamicParams = false;
export function generateStaticParams() {
  return intentions.map((i) => ({ slug: i.id }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = intentions.find((i) => i.id === slug);
  return c ? { title: c.title, description: c.description } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const c = intentions.find((i) => i.id === slug);
  if (!c) notFound();
  const list = products.filter((p) => p.intentions?.includes(c.id));
  return (
    <main>
      <PageHeader eyebrow="Shop by Intention" title={c.title} intro={c.description} />
      <section className="container-page pb-24 lg:pb-32">
        <ProductGrid products={list} emptyText={shopPage.categoryEmpty(c.title)} />
        <p className="mt-12">
          <Link href="/shop" className="inline-flex min-h-11 items-center text-[0.72rem] font-bold tracking-[0.2em] text-botanical uppercase underline decoration-gold underline-offset-8">
            {shopPage.detail.backLabel}
          </Link>
        </p>
      </section>
    </main>
  );
}
