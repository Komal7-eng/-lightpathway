import { bookingSection } from "@/content/booking";

/**
 * "How booking works": four numbered steps, then a plain list of the
 * confirmed practical details. All wording lives in content/booking.ts and
 * content/business.ts.
 */
export default function BookingSteps() {
  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="section-y scroll-mt-20 overflow-x-clip"
    >
      <div className="container-page">
        <p className="eyebrow flex items-center gap-4">
          <span aria-hidden className="h-px w-10 bg-gold" />
          <span className="text-botanical/80">{bookingSection.eyebrow}</span>
        </p>
        <h2
          id="booking-heading"
          className="mt-6 text-4xl leading-[1.1] text-balance sm:text-5xl xl:text-6xl"
        >
          {bookingSection.heading}
        </h2>

        <ol className="mt-14 grid list-none gap-x-10 gap-y-10 p-0 md:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {bookingSection.steps.map((step, index) => (
            <li key={step.title} className="border-t border-gold/60 pt-6">
              <span aria-hidden className="font-heading text-sm tracking-[0.2em] text-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-2xl leading-snug text-botanical">{step.title}</h3>
              <p className="mt-3 text-base leading-7 text-ink/80">{step.text}</p>
            </li>
          ))}
        </ol>

        <h3 className="mt-20 text-[0.72rem] font-bold tracking-[0.2em] text-botanical/80 uppercase lg:mt-28">
          {bookingSection.goodToKnowLabel}
        </h3>
        <dl className="mt-6 grid gap-x-12 md:grid-cols-2">
          {bookingSection.goodToKnow.map((item) => (
            <div key={item.label} className="border-t border-gold/40 py-5">
              <dt className="text-[0.72rem] font-bold tracking-[0.2em] text-ink/70 uppercase">
                {item.label}
              </dt>
              <dd className="mt-2 text-base leading-7 text-ink/85">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
