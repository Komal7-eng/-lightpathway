import { Plus } from "lucide-react";
import InstagramLink from "@/components/ui/InstagramLink";
import { faqSection, type Faq } from "@/content/booking";

/**
 * FAQ as native expandable items: keyboard accessible with no JavaScript,
 * square corners and gold hairlines to match the rest of the site.
 */
export default function FaqList({ items }: { items: readonly Faq[] }) {
  if (items.length === 0) return null;
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-y scroll-mt-20 overflow-x-clip"
    >
      <div className="container-page">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-4">
              <span aria-hidden className="h-px w-10 bg-gold" />
              <span className="text-botanical/80">{faqSection.eyebrow}</span>
            </p>
            <h2
              id="faq-heading"
              className="mt-6 text-4xl leading-[1.1] text-balance sm:text-5xl"
            >
              {faqSection.heading}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-gold/50">
              {items.map((faq) => (
                <details key={faq.id} className="group border-b border-gold/50">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 outline-offset-4 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-lg leading-snug text-botanical sm:text-xl">
                      {faq.question}
                    </h3>
                    <Plus
                      aria-hidden
                      className="mt-1 size-5 shrink-0 text-gold transition-transform duration-500 ease-luxe group-open:rotate-45"
                    />
                  </summary>
                  <div className="max-w-2xl pb-8 text-base leading-7 text-ink/80">
                    <p>{faq.answer}</p>
                    {faq.instagramLink && <InstagramLink className="mt-5" />}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
