import Image from "next/image";
import { crystalGuides, featuredCrystalsSection } from "@/content/featured-crystals";

/**
 * Homepage "Featured Crystals" section: educational guides, not a product
 * listing. Sits on deep botanical green to give the page a change of rhythm
 * between the two ivory sections. Entries alternate image side on desktop.
 */
export default function FeaturedCrystals() {
  return (
    <section
      id="featured-crystals"
      aria-labelledby="featured-crystals-heading"
      className="section-y overflow-x-clip bg-botanical text-ivory"
    >
      <div className="container-page">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow flex items-center justify-center gap-4">
            <span aria-hidden className="h-px w-10 bg-gold" />
            <span className="text-gold">{featuredCrystalsSection.eyebrow}</span>
            <span aria-hidden className="h-px w-10 bg-gold" />
          </p>
          <h2
            id="featured-crystals-heading"
            className="mt-6 text-4xl leading-[1.1] text-balance text-ivory sm:text-5xl xl:text-6xl"
          >
            {featuredCrystalsSection.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg leading-8 text-ivory/80">
            {featuredCrystalsSection.intro}
          </p>
        </div>

        {/* Guides */}
        <ul className="mt-16 flex list-none flex-col gap-20 p-0 lg:mt-24 lg:gap-28">
          {crystalGuides.map((guide, index) => {
            const flip = index % 2 === 1;
            return (
              <li
                key={guide.id}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-x-16"
              >
                <div
                  className={`relative lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}
                >
                  {/* Offset gold frame (decorative) */}
                  <div
                    aria-hidden
                    className={`absolute inset-0 border border-gold/70 ${
                      flip
                        ? "-translate-x-3 translate-y-3 sm:-translate-x-4 sm:translate-y-4"
                        : "translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4"
                    }`}
                  />
                  <div className="relative aspect-[4/3] overflow-hidden bg-ivory/10">
                    <Image
                      src={guide.image.src}
                      alt={guide.image.alt}
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: guide.image.position }}
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}
                >
                  <span aria-hidden className="font-heading text-sm tracking-[0.2em] text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-3xl leading-tight text-ivory sm:text-4xl">
                    {guide.name}
                  </h3>
                  <p className="mt-5 max-w-md text-lg leading-8 text-ivory/80">
                    {guide.description}
                  </p>

                  <div className="mt-8 border-t border-gold/50 pt-5">
                    <p className="text-[0.72rem] font-bold tracking-[0.2em] text-gold uppercase">
                      {featuredCrystalsSection.associationsLabel}
                    </p>
                    <ul className="mt-3 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-base text-ivory">
                      {guide.associations.map((word) => (
                        <li key={word} className="flex items-center gap-3">
                          <span aria-hidden className="h-px w-4 bg-gold" />
                          {word}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mx-auto mt-16 max-w-xl text-center text-sm leading-6 text-ivory/70 lg:mt-24">
          {featuredCrystalsSection.note}
        </p>
      </div>
    </section>
  );
}
