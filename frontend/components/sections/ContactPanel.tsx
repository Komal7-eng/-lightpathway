import InstagramLink from "@/components/ui/InstagramLink";
import { contactPage } from "@/content/contact-page";

const dt = "text-[0.72rem] font-bold tracking-[0.2em] text-ink/70 uppercase";

/**
 * Contact page body. Instagram is the working channel, so the main block is
 * an Instagram enquiry panel. There is no website form. Email and WhatsApp
 * rows appear only when real values are configured.
 */
export default function ContactPanel() {
  const { enquire, details, email, whatsapp } = contactPage;
  return (
    <section aria-label="Contact" className="container-page pb-24 lg:pb-32">
      <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-16">
        {/* Enquiry panel first on mobile: it is the main action. */}
        <div className="lg:order-2 lg:col-span-7">
          <div className="bg-sage/25 px-6 py-12 sm:px-12 sm:py-16">
            <p className="eyebrow flex items-center gap-4">
              <span aria-hidden className="h-px w-10 bg-gold" />
              <span className="text-botanical/80">{enquire.eyebrow}</span>
            </p>
            <h2 className="mt-6 text-4xl leading-[1.1] text-balance sm:text-5xl">{enquire.heading}</h2>
            <p className="mt-4 font-heading text-2xl text-botanical">{enquire.handle}</p>
            <p className="mt-6 max-w-lg text-lg leading-8 text-ink/85">{enquire.text}</p>

            <p className={`mt-8 ${dt}`}>{enquire.topicsLabel}</p>
            <ul className="mt-4 grid list-none gap-3 p-0 text-lg text-botanical">
              {enquire.topics.map((t) => (
                <li key={t} className="flex items-center gap-4">
                  <span aria-hidden className="h-px w-6 bg-gold" />
                  {t}
                </li>
              ))}
            </ul>

            <InstagramLink variant="button" label={enquire.button} className="mt-10" />
            <p className="mt-4 text-sm text-ink/70">{enquire.note}</p>
          </div>
        </div>

        <dl className="lg:order-1 lg:col-span-5">
          {details.map((d) => (
            <div key={d.label} className="border-t border-gold/40 py-5">
              <dt className={dt}>{d.label}</dt>
              <dd className="mt-2 text-base leading-7 text-ink/85">{d.value}</dd>
            </div>
          ))}
          {email && (
            <div className="border-t border-gold/40 py-5">
              <dt className={dt}>Email</dt>
              <dd className="mt-2 text-base">
                <a className="underline decoration-gold underline-offset-4" href={`mailto:${email}`}>{email}</a>
              </dd>
            </div>
          )}
          {whatsapp && (
            <div className="border-t border-gold/40 py-5">
              <dt className={dt}>WhatsApp</dt>
              <dd className="mt-2 text-base">
                <a className="underline decoration-gold underline-offset-4" href={whatsapp} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
              </dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  );
}
