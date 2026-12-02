import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import InstagramLink from "@/components/ui/InstagramLink";
import { products } from "@/content/products";
import { shopPage } from "@/content/shop-page";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const d = shopPage.detail;
  return (
    <main className="container-page pt-32 pb-24 lg:pt-44 lg:pb-32">
      <Link href="/shop" className="inline-flex min-h-11 items-center text-[0.72rem] font-bold tracking-[0.2em] text-botanical uppercase underline decoration-gold underline-offset-8">
        {d.backLabel}
      </Link>
      <div className="mt-10 grid gap-y-10 lg:grid-cols-12 lg:gap-x-16">
        <div className="relative aspect-[4/5] overflow-hidden lg:col-span-6">
          <Image src={p.image} alt={p.imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h1 className="text-4xl sm:text-5xl">{p.name}</h1>
          <p className="mt-4 text-lg text-botanical">
            {p.priceInr !== undefined ? `₹${p.priceInr.toLocaleString("en-IN")}` : d.priceFallback}
          </p>
          <p className="mt-6 text-lg leading-8 text-ink/85">{p.description}</p>
          {p.chakra && (
            <p className="mt-6 text-sm text-ink/70">
              <span className="font-bold tracking-[0.15em] uppercase">{d.chakraLabel}: </span>{p.chakra}
            </p>
          )}
          <div className="mt-10">
            <InstagramLink variant="button" label={d.enquiryLabel} />
            <p className="mt-4 max-w-sm text-sm leading-6 text-ink/70">{d.enquiryNote}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
