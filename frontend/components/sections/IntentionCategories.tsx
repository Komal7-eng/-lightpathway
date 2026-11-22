import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { intentions, intentionsSection } from "@/content/intentions";

/**
 * Per-card layout for the editorial grid. Kept here (not in the data file)
 * because it is presentation, not content. Full class names are written out
 * so Tailwind can see them.
 */
const layout = [
  // 1: wide, leads row one
  { item: "lg:col-span-7", image: "aspect-[4/3] lg:aspect-auto lg:h-[28rem]", sizes: "(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw" },
  // 2: narrower and dropped slightly for an editorial stagger
  { item: "lg:col-span-5 lg:mt-16", image: "aspect-[4/3] lg:aspect-auto lg:h-[28rem]", sizes: "(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw" },
  // 3-4: row two
  { item: "lg:col-span-4", image: "aspect-[4/3] lg:aspect-[4/5]", sizes: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" },
  { item: "lg:col-span-4 lg:mt-10", image: "aspect-[4/3] lg:aspect-[4/5]", sizes: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" },
  // 5: spans both columns on tablet so the grid has no orphan
  { item: "md:col-span-2 lg:col-span-4", image: "aspect-[4/3] md:aspect-[16/9] lg:aspect-[4/5]", sizes: "(min-width: 1024px) 33vw, 100vw" },
] as const;

/**
 * Homepage "Shop by Intention" section. Each card is one link; its name comes
 * from the title and its description from the short line, so screen readers
 * hear a clean "Love & Relationships, link" instead of the whole card.
 */
export default function IntentionCategories() {
  return (
    <section
      id="intentions"
      aria-labelledby="intentions-heading"
      className="section-y relative overflow-x-clip"
    >
      <div className="container-page">
        {/* Heading */}
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-12">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-4">
              <span aria-hidden className="h-px w-10 bg-gold" />
              <span className="text-botanical/80">{intentionsSection.eyebrow}</span>
            </p>
            <h2
              id="intentions-heading"
              className="mt-6 text-4xl leading-[1.1] text-balance sm:text-5xl xl:text-6xl"
            >
              {intentionsSection.heading}
            </h2>
          </div>
          <p className="max-w-md text-lg leading-8 text-ink/80 lg:col-span-4 lg:col-start-9 lg:pb-2">
            {intentionsSection.intro}
          </p>
        </div>

        {/* Categories */}
        <ul className="mt-14 grid list-none gap-x-8 gap-y-14 p-0 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
          {intentions.map((item, index) => {
            const l = layout[index];
            const titleId = `intention-${item.id}-title`;
            const descId = `intention-${item.id}-desc`;
            return (
              <li key={item.id} className={l.item}>
                <Link
                  href={item.href}
                  aria-labelledby={titleId}
                  aria-describedby={descId}
                  className="group block outline-offset-8"
                >
                  <div className={`relative overflow-hidden bg-sage/20 ${l.image}`}>
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes={l.sizes}
                      className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.04]"
                      style={{ objectPosition: item.image.position }}
                    />
                  </div>

                  <div className="mt-6 border-t border-gold/50 pt-5">
                    <div className="flex items-baseline gap-4">
                      <span
                        aria-hidden
                        className="font-heading text-sm tracking-[0.2em] text-gold"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3
                        id={titleId}
                        className="text-2xl leading-snug text-botanical transition-colors duration-500 ease-luxe sm:text-[1.7rem]"
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p id={descId} className="mt-3 max-w-sm text-base leading-7 text-ink/75">
                      {item.description}
                    </p>
                    <span
                      aria-hidden
                      className="mt-5 inline-flex items-center gap-3 text-[0.72rem] font-bold tracking-[0.2em] text-botanical uppercase"
                    >
                      {intentionsSection.linkLabel}
                      <span className="h-px w-8 bg-gold transition-all duration-500 ease-luxe group-hover:w-16" />
                      <ArrowRight className="size-4 text-gold transition-transform duration-500 ease-luxe group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
