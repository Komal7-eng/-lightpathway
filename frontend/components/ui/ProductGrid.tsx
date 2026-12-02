import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/content/types";
import InstagramLink from "@/components/ui/InstagramLink";

type Props = { products: readonly Product[]; emptyTitle?: string; emptyText: string };

/** Product cards, or a calm empty state when there are no real products yet. */
export default function ProductGrid({ products, emptyTitle, emptyText }: Props) {
  if (products.length === 0) {
    return (
      <div className="border-y border-gold/50 py-16 text-center">
        {emptyTitle && <h3 className="text-3xl text-botanical">{emptyTitle}</h3>}
        <p className="mx-auto mt-4 max-w-md text-lg leading-8 text-ink/80">{emptyText}</p>
        <div className="mt-8 flex justify-center"><InstagramLink label="Message on Instagram" /></div>
      </div>
    );
  }
  return (
    <ul className="grid list-none gap-x-8 gap-y-14 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <li key={p.slug}>
          <Link href={`/shop/${p.slug}`} className="group block">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.03]" />
            </div>
            <h3 className="mt-5 text-2xl text-botanical">{p.name}</h3>
            <p className="mt-2 text-sm text-ink/70">
              {p.priceInr !== undefined ? `₹${p.priceInr.toLocaleString("en-IN")}` : "Enquire on Instagram"}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
