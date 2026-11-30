import Link from "next/link";
import { ArrowRight } from "lucide-react";
import InstagramLink from "@/components/ui/InstagramLink";
import { tarotPage } from "@/content/tarot-page";

/**
 * Tarot page body: the two approaches (intuitive guidance and predictive
 * readings), what you can explore, how a reading works and a clear note on
 * what readings do not promise.
 */
export default function TarotOverview() {
  const { approaches, explore, process, careful, moreServices } = tarotPage;
  return (
    <>
      {/* Two approaches */}
      <section aria-label="Types of reading" className="container-page">
        <ol className="list-none border-t border-gold/50 p-0">
          {approaches.map((a, index) => (
            <li key={a.id} className="border-b border-gold/50 py-12 lg:py-16">
              <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-12">
                <div className="lg:col-span-5">
                  <span aria-hidden className="font-heading text-sm tracking-[0.2em] text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-4 text-3xl leading-tight text-balance sm:text-4xl">
                    {a.title}
                  </h2>
                </div>
                <div className="lg:col-span-6 lg:col-start-7 lg:pt-8">
                  <p className="max-w-lg text-lg leading-8 text-ink/85 sm:text-xl sm:leading-9">
                    {a.text}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        {/* What you can explore + actions */}
        <div className="grid gap-y-10 py-12 lg:grid-cols-12 lg:gap-x-12 lg:py-16">
          <div className="lg:col-span-5">
            <p className="text-[0.72rem] font-bold tracking-[0.2em] text-ink/70 uppercase">
              {explore.label}
            </p>
            <ul className="mt-4 grid list-none gap-3 p-0 text-lg text-botanical">
              {explore.items.map((item) => (
                <li key={item} className="flex items-center gap-4">
                  <span aria-hidden className="h-px w-6 bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-start gap-x-8 gap-y-5 lg:col-span-6 lg:col-start-7">
            <InstagramLink label="Enquire about a reading" />
            <Link
              href={moreServices.href}
              className="group inline-flex min-h-11 items-center gap-3 text-[0.72rem] font-bold tracking-[0.2em] text-botanical uppercase"
            >
              {moreServices.label}
              <span
                aria-hidden
                className="h-px w-8 bg-gold transition-all duration-500 ease-luxe group-hover:w-16"
              />
              <ArrowRight
                aria-hidden
                className="size-4 text-gold transition-transform duration-500 ease-luxe group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* How a reading works */}
      <section
        aria-labelledby="reading-process-heading"
        className="section-y overflow-x-clip"
      >
        <div className="container-page">
          <p className="eyebrow flex items-center gap-4">
            <span aria-hidden className="h-px w-10 bg-gold" />
            <span className="text-botanical/80">{process.eyebrow}</span>
          </p>
          <h2
            id="reading-process-heading"
            className="mt-6 text-4xl leading-[1.1] text-balance sm:text-5xl xl:text-6xl"
          >
            {process.heading}
          </h2>
          <ol className="mt-14 grid list-none gap-x-10 gap-y-10 p-0 md:grid-cols-3 lg:mt-20">
            {process.steps.map((step, index) => (
              <li key={step.title} className="border-t border-gold/60 pt-6">
                <span aria-hidden className="font-heading text-sm tracking-[0.2em] text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-2xl leading-snug text-botanical">{step.title}</h3>
                <p className="mt-3 text-base leading-7 text-ink/80">{step.text}</p>
              </li>
            ))}
          </ol>

          <aside className="mt-14 max-w-2xl border-l border-gold pl-6 lg:mt-20">
            <p className="text-[0.72rem] font-bold tracking-[0.2em] text-botanical/80 uppercase">
              {careful.label}
            </p>
            <p className="mt-3 text-base leading-7 text-ink/85">{careful.text}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
