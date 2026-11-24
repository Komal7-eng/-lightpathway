import { testimonials, testimonialsSection } from "@/content/testimonials";

/**
 * Homepage testimonials. Renders nothing at all while there are no genuine,
 * permitted testimonials in content/testimonials.ts, so no empty heading or
 * placeholder ever appears on the live site.
 */
export default function Testimonials() {
  const items = testimonials.filter((t) => t.permissionGranted === true);
  if (items.length === 0) return null;

  const single = items.length === 1;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="section-y overflow-x-clip bg-lavender/30"
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow flex items-center justify-center gap-4">
            <span aria-hidden className="h-px w-10 bg-gold" />
            <span className="text-botanical/80">{testimonialsSection.eyebrow}</span>
            <span aria-hidden className="h-px w-10 bg-gold" />
          </p>
          <h2
            id="testimonials-heading"
            className="mt-6 text-4xl leading-[1.1] text-balance sm:text-5xl xl:text-6xl"
          >
            {testimonialsSection.heading}
          </h2>
        </div>

        <ul
          className={`mt-14 grid list-none gap-8 p-0 lg:mt-20 ${
            single
              ? "mx-auto max-w-3xl"
              : "md:grid-cols-2 lg:grid-cols-3 lg:gap-10"
          }`}
        >
          {items.map((t) => (
            <li key={t.id} className="flex">
              <figure className="flex w-full flex-col border border-gold/50 bg-ivory p-8 lg:p-10">
                <span
                  aria-hidden
                  className="font-heading text-5xl leading-none text-gold"
                >
                  &ldquo;
                </span>
                <blockquote
                  className={`mt-4 flex-1 leading-8 text-ink/90 ${
                    single ? "text-xl sm:text-2xl sm:leading-10" : "text-lg"
                  }`}
                >
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 border-t border-gold/50 pt-5">
                  <span className="block font-heading text-lg text-botanical">{t.name}</span>
                  {t.detail && (
                    <span className="mt-1 block text-sm text-ink/70">{t.detail}</span>
                  )}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
