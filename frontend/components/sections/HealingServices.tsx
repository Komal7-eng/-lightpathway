import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { healingServices, healingServicesSection } from "@/content/healing-services";

/**
 * Card looks, repeated in a fixed order so no two neighbours match on desktop
 * (3 columns), tablet (2 columns) or mobile (1 column). Presentation lives
 * here, content lives in the data file. Full class names are written out so
 * Tailwind can see them.
 */
const looks = [
  {
    card: "bg-botanical text-ivory border-botanical hover:border-gold",
    number: "text-gold",
    title: "text-ivory",
    body: "text-ivory/80",
    rule: "border-gold/50",
    link: "text-ivory",
  },
  {
    card: "bg-lavender/35 text-botanical border-lavender hover:border-gold",
    number: "text-botanical/70",
    title: "text-botanical",
    body: "text-ink/80",
    rule: "border-botanical/25",
    link: "text-botanical",
  },
  {
    card: "bg-ivory text-botanical border-gold/50 hover:border-gold",
    number: "text-gold",
    title: "text-botanical",
    body: "text-ink/80",
    rule: "border-gold/50",
    link: "text-botanical",
  },
  {
    card: "bg-sage/30 text-botanical border-sage hover:border-gold",
    number: "text-botanical/70",
    title: "text-botanical",
    body: "text-ink/80",
    rule: "border-botanical/25",
    link: "text-botanical",
  },
  {
    card: "bg-botanical text-ivory border-botanical hover:border-gold",
    number: "text-gold",
    title: "text-ivory",
    body: "text-ivory/80",
    rule: "border-gold/50",
    link: "text-ivory",
  },
  {
    card: "bg-lavender/35 text-botanical border-lavender hover:border-gold",
    number: "text-botanical/70",
    title: "text-botanical",
    body: "text-ink/80",
    rule: "border-botanical/25",
    link: "text-botanical",
  },
] as const;

/**
 * Homepage "Healing Services" section: all six services as whole-card links.
 * Each card's accessible name is its title and its description is the short
 * line, so screen readers hear "Chakra Balancing, link" not the whole card.
 */
export default function HealingServices() {
  return (
    <section
      id="healing-services"
      aria-labelledby="healing-services-heading"
      className="section-y overflow-x-clip"
    >
      <div className="container-page">
        {/* Heading */}
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-12">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-4">
              <span aria-hidden className="h-px w-10 bg-gold" />
              <span className="text-botanical/80">{healingServicesSection.eyebrow}</span>
            </p>
            <h2
              id="healing-services-heading"
              className="mt-6 text-4xl leading-[1.1] text-balance sm:text-5xl xl:text-6xl"
            >
              {healingServicesSection.heading}
            </h2>
          </div>
          <p className="max-w-md text-lg leading-8 text-ink/80 lg:col-span-4 lg:col-start-9 lg:pb-2">
            {healingServicesSection.intro}
          </p>
        </div>

        {/* Services */}
        <ul className="mt-14 grid list-none gap-6 p-0 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {healingServices.map((service, index) => {
            const look = looks[index % looks.length];
            const titleId = `service-${service.id}-title`;
            const descId = `service-${service.id}-desc`;
            return (
              <li key={service.id} className="flex">
                <Link
                  href={service.href}
                  aria-labelledby={titleId}
                  aria-describedby={descId}
                  className={`group flex w-full flex-col border transition-colors duration-500 ease-luxe outline-offset-4 ${look.card}`}
                >
                  {service.image && (
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.04]"
                        style={{ objectPosition: service.image.position }}
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-8 lg:p-10">
                    <span
                      aria-hidden
                      className={`font-heading text-sm tracking-[0.2em] ${look.number}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3
                      id={titleId}
                      className={`mt-10 min-h-[4.5rem] text-2xl leading-snug sm:text-[1.7rem] lg:mt-14 ${look.title}`}
                    >
                      {service.title}
                    </h3>
                    <p
                      id={descId}
                      className={`mt-4 max-w-sm flex-1 text-base leading-7 ${look.body}`}
                    >
                      {service.description}
                    </p>

                    <div className={`mt-8 border-t pt-5 ${look.rule}`}>
                      <span
                        aria-hidden
                        className={`inline-flex items-center gap-3 text-[0.72rem] font-bold tracking-[0.2em] uppercase ${look.link}`}
                      >
                        {healingServicesSection.linkLabel}
                        <span className="h-px w-8 bg-gold transition-all duration-500 ease-luxe group-hover:w-16" />
                        <ArrowRight className="size-4 text-gold transition-transform duration-500 ease-luxe group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mx-auto mt-14 max-w-xl text-center text-sm leading-6 text-ink/70 lg:mt-20">
          {healingServicesSection.note}
        </p>
      </div>
    </section>
  );
}
