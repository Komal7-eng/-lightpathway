import Image from "next/image";
import { about } from "@/content/about";

/**
 * Homepage About section: brand story and three values. Sits on ivory like
 * the Healing Services section above it, so a fine gold rule marks the start
 * of the section instead of a background change.
 */
export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-y overflow-x-clip"
    >
      <div className="container-page">
        <div aria-hidden className="mb-16 h-px bg-gold/50 lg:mb-24" />

        <div className="grid items-center gap-y-14 lg:grid-cols-12 lg:gap-x-16">
          {/* Imagery */}
          <div className="relative lg:col-span-5">
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 border border-gold sm:translate-x-5 sm:translate-y-5"
            />
            <div className="relative aspect-[5/4] overflow-hidden bg-sage/20 sm:aspect-[4/3] lg:aspect-[4/5]">
              <Image
                src={about.image.src}
                alt={about.image.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
                style={{ objectPosition: about.image.position }}
              />
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-7 lg:col-start-7">
            <p className="eyebrow flex items-center gap-4">
              <span aria-hidden className="h-px w-10 bg-gold" />
              <span className="text-botanical/80">{about.eyebrow}</span>
            </p>
            <h2
              id="about-heading"
              className="mt-6 text-4xl leading-[1.1] text-balance sm:text-5xl xl:text-[3.5rem]"
            >
              {about.heading}
            </h2>
            <div className="mt-8 max-w-xl space-y-5 text-lg leading-8 text-ink/80">
              {about.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mt-20 lg:mt-28">
          <h3 className="text-[0.72rem] font-bold tracking-[0.2em] text-botanical/80 uppercase">
            {about.valuesLabel}
          </h3>
          <ul className="mt-6 grid list-none gap-x-10 gap-y-10 p-0 md:grid-cols-3">
            {about.values.map((value, index) => (
              <li key={value.id} className="border-t border-gold/60 pt-6">
                <span aria-hidden className="font-heading text-sm tracking-[0.2em] text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-4 text-2xl leading-snug text-botanical">{value.title}</h4>
                <p className="mt-3 max-w-xs text-base leading-7 text-ink/80">
                  {value.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
