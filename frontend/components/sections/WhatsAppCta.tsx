import { ArrowRight } from "lucide-react";
import { whatsappCta } from "@/content/whatsapp-cta";
import { whatsappLink } from "@/lib/whatsapp";

/**
 * Homepage WhatsApp call-to-action. whatsappLink() returns null when no
 * number is configured, and then this section renders nothing at all.
 */
export default function WhatsAppCta() {
  const href = whatsappLink(whatsappCta.message);
  if (!href) return null;

  return (
    <section
      id="whatsapp"
      aria-labelledby="whatsapp-heading"
      className="section-y overflow-x-clip bg-sage/25"
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow flex items-center justify-center gap-4">
            <span aria-hidden className="h-px w-10 bg-gold" />
            <span className="text-botanical/80">{whatsappCta.eyebrow}</span>
            <span aria-hidden className="h-px w-10 bg-gold" />
          </p>
          <h2
            id="whatsapp-heading"
            className="mt-6 text-4xl leading-[1.1] text-balance sm:text-5xl xl:text-6xl"
          >
            {whatsappCta.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg leading-8 text-ink/80">
            {whatsappCta.text}
          </p>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex min-h-12 items-center justify-center gap-3 bg-botanical px-6 py-4 text-[0.72rem] font-bold tracking-[0.16em] whitespace-nowrap text-ivory uppercase transition-colors duration-500 ease-luxe hover:bg-gold hover:text-botanical sm:px-8 sm:text-[0.78rem] sm:tracking-[0.2em]"
          >
            {whatsappCta.buttonLabel}
            <span className="sr-only">(opens in a new tab)</span>
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
