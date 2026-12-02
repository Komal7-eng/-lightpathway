import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { intentions } from "@/content/intentions";
import { shopPage } from "@/content/shop-page";

/** Category tiles for the shop, one per intention, linking to /shop/category/[id]. */
export default function ShopCategories() {
  return (
    <section aria-labelledby="shop-categories-heading" className="container-page pb-20 lg:pb-28">
      <h2 id="shop-categories-heading" className="text-[0.72rem] font-bold tracking-[0.2em] text-botanical/80 uppercase">
        {shopPage.categoriesHeading}
      </h2>
      <ul className="mt-8 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {intentions.map((c) => (
          <li key={c.id}>
            <Link href={`/shop/category/${c.id}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.03]" style={{ objectPosition: c.image.position }} />
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl text-botanical">{c.title}</h3>
                  <p className="mt-2 max-w-xs text-base leading-7 text-ink/75">{c.description}</p>
                </div>
                <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0 text-gold" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
