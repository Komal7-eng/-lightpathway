import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { aboutPage } from "@/content/about-page";

const linkClass =
  "group inline-flex min-h-11 items-center gap-3 text-[0.72rem] font-bold tracking-[0.2em] text-botanical uppercase";

function ArrowLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className={linkClass}>
      {label}
      <span aria-hidden className="h-px w-8 bg-gold transition-all duration-500 ease-luxe group-hover:w-16" />
      <ArrowRight aria-hidden className="size-4 text-gold transition-transform duration-500 ease-luxe group-hover:translate-x-1" />
    </Link>
  );
}

/** Body of the /about page: story, philosophy, offerings, values, closing. */
export default function AboutStory() {
  const { story, image, philosophy, offer, values, valuesLabel, closing } = aboutPage;
  return (
    <>
      <section aria-label="Our story" className="container-page">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-12">
          <div className="space-y-6 lg:col-span-6">
            {story.map((p) => (
              <p key={p} className="max-w-xl text-lg leading-8 text-ink/85 sm:text-xl sm:leading-9">
                {p}
              </p>
            ))}
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
                style={{ objectPosition: image.position }}
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="philosophy-heading" className="section-y overflow-x-clip">
        <div className="container-page grid gap-y-8 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-4">
              <span aria-hidden className="h-px w-10 bg-gold" />
              <span className="text-botanical/80">{philosophy.eyebrow}</span>
            </p>
            <h2 id="philosophy-heading" className="mt-6 text-4xl leading-[1.1] text-balance sm:text-5xl">
              {philosophy.heading}
            </h2>
          </div>
          <div className="space-y-5 lg:col-span-6 lg:col-start-7 lg:pt-4">
            {philosophy.paragraphs.map((p, i) => (
              <p
                key={p}
                className={i === philosophy.paragraphs.length - 1 ? "max-w-lg text-sm leading-6 text-ink/70" : "max-w-lg text-lg leading-8 text-ink/85"}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="offer-heading" className="bg-sage/25 section-y overflow-x-clip">
        <div className="container-page">
          <p className="eyebrow flex items-center gap-4">
            <span aria-hidden className="h-px w-10 bg-gold" />
            <span className="text-botanical/80">{offer.eyebrow}</span>
          </p>
          <h2 id="offer-heading" className="mt-6 text-4xl leading-[1.1] text-balance sm:text-5xl">
            {offer.heading}
          </h2>
          <ul className="mt-14 grid list-none gap-x-10 gap-y-12 p-0 md:grid-cols-3">
            {offer.items.map((item) => (
              <li key={item.id} className="border-t border-gold/60 pt-6">
                <h3 className="text-2xl text-botanical">{item.title}</h3>
                <p className="mt-3 text-base leading-7 text-ink/80">{item.text}</p>
                <div className="mt-5"><ArrowLink {...item.link} /></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="section-y overflow-x-clip">
        <div className="container-page">
          <h2 id="values-heading" className="text-[0.72rem] font-bold tracking-[0.2em] text-botanical/80 uppercase">
            {valuesLabel}
          </h2>
          <ul className="mt-8 grid list-none gap-x-10 gap-y-10 p-0 md:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.id} className="border-t border-gold/60 pt-6">
                <span aria-hidden className="font-heading text-sm tracking-[0.2em] text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-2xl text-botanical">{v.title}</h3>
                <p className="mt-3 text-base leading-7 text-ink/80">{v.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-closing-heading" className="section-y bg-sage/25">
        <div className="container-page mx-auto max-w-2xl text-center">
          <h2 id="about-closing-heading" className="text-4xl leading-[1.1] text-balance sm:text-5xl">
            {closing.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg leading-8 text-ink/80">{closing.text}</p>
          <div className="mt-8 flex justify-center"><ArrowLink {...closing.link} /></div>
        </div>
      </section>
    </>
  );
}
