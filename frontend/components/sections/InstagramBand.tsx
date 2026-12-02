import InstagramLink from "@/components/ui/InstagramLink";
import { business } from "@/content/business";
import { enquiryBand } from "@/content/booking";

/** Closing call-to-action band: sends people to Instagram to enquire. */
export default function InstagramBand() {
  return (
    <section
      aria-labelledby="enquire-heading"
      className="section-y overflow-x-clip bg-sage/25"
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow flex items-center justify-center gap-4">
            <span aria-hidden className="h-px w-10 bg-gold" />
            <span className="text-botanical/80">{enquiryBand.eyebrow}</span>
            <span aria-hidden className="h-px w-10 bg-gold" />
          </p>
          <h2
            id="enquire-heading"
            className="mt-6 text-4xl leading-[1.1] text-balance sm:text-5xl xl:text-6xl"
          >
            {enquiryBand.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg leading-8 text-ink/80">
            {enquiryBand.text}
          </p>
          <InstagramLink
            variant="button"
            label={enquiryBand.buttonLabel}
            className="mt-10"
          />
          <p className="mt-5 text-sm text-ink/70">{business.instagram.handle}</p>
        </div>
      </div>
    </section>
  );
}
