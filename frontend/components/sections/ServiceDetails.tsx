import Link from "next/link";
import { ArrowRight } from "lucide-react";
import InstagramLink from "@/components/ui/InstagramLink";
import { healingServices } from "@/content/healing-services";
import { healingServicesPage } from "@/content/healing-services-page";

/**
 * Full list of healing services for the /healing-services page. One row per
 * service, each with an anchor id (for example #chakra-balancing) so a
 * section can be linked to directly.
 */
export default function ServiceDetails() {
  return (
    <section aria-label="All healing services" className="container-page">
      <ol className="list-none border-t border-gold/50 p-0">
        {healingServices.map((service, index) => {
          const more = healingServicesPage.moreLinks[service.id];
          const detail = healingServicesPage.details[service.id];
          return (
            <li
              key={service.id}
              id={service.id}
              className="scroll-mt-28 border-b border-gold/50 py-12 lg:py-16"
            >
              <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-12">
                <div className="lg:col-span-5">
                  <span
                    aria-hidden
                    className="font-heading text-sm tracking-[0.2em] text-gold"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-4 text-3xl leading-tight text-balance sm:text-4xl">
                    {service.title}
                  </h2>
                </div>

                <div className="lg:col-span-6 lg:col-start-7 lg:pt-8">
                  <p className="max-w-lg text-lg leading-8 text-ink/85 sm:text-xl sm:leading-9">
                    {service.description}
                  </p>

                  {detail?.extra && (
                    <p className="mt-5 max-w-lg text-base leading-7 text-ink/80">
                      {detail.extra}
                    </p>
                  )}

                  {detail?.includes && (
                    <div className="mt-6">
                      <p className="text-[0.72rem] font-bold tracking-[0.2em] text-ink/70 uppercase">
                        {detail.includes.label}
                      </p>
                      <ul className="mt-3 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-base text-botanical">
                        {detail.includes.items.map((item) => (
                          <li key={item} className="flex items-center gap-3">
                            <span aria-hidden className="h-px w-4 bg-gold" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {detail?.care && (
                    <p className="mt-5 max-w-lg text-sm leading-6 text-ink/70">
                      {detail.care}
                    </p>
                  )}

                  <p className="mt-6 max-w-lg text-sm leading-6 text-ink/70">
                    {healingServicesPage.metaLine}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
                    <InstagramLink />
                    {more && (
                      <Link
                        href={more.href}
                        className="group inline-flex min-h-11 items-center gap-3 text-[0.72rem] font-bold tracking-[0.2em] text-botanical uppercase"
                      >
                        {more.label}
                        <span
                          aria-hidden
                          className="h-px w-8 bg-gold transition-all duration-500 ease-luxe group-hover:w-16"
                        />
                        <ArrowRight
                          aria-hidden
                          className="size-4 text-gold transition-transform duration-500 ease-luxe group-hover:translate-x-1"
                        />
                      </Link>
                    )}
                  </div>
                  <p className="mt-3 text-sm text-ink/60">
                    {healingServicesPage.enquiryNote(service.title)}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="mx-auto mt-12 max-w-xl text-center text-sm leading-6 text-ink/70 lg:mt-16">
        {healingServicesPage.note}
      </p>
    </section>
  );
}
