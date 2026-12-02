import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import { hero } from "@/content/home";

/**
 * Homepage hero. Sits on the same ivory as the page, so the transparent
 * navbar above it keeps full contrast. The photograph starts below the
 * navbar zone and the navbar turns solid once the page scrolls.
 */
export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-x-clip">
      <div className="container-page grid items-center gap-y-16 pt-28 pb-24 lg:min-h-svh lg:grid-cols-12 lg:gap-x-12 lg:pt-32 lg:pb-28">
        {/* Text */}
        <div className="lg:col-span-5">
          <p className="eyebrow animate-fade-up flex items-center gap-4 [animation-delay:100ms]">
            <span aria-hidden className="h-px w-10 bg-gold" />
            <span className="text-botanical/80">{hero.eyebrow}</span>
          </p>

          <h1
            id="hero-heading"
            className="animate-fade-up mt-6 text-5xl leading-[1.05] text-balance [animation-delay:250ms] sm:text-6xl xl:text-7xl"
          >
            {hero.headline}
          </h1>

          <p className="animate-fade-up mt-8 max-w-md text-lg leading-8 text-ink/80 [animation-delay:450ms]">
            {hero.intro}
          </p>

          <div className="animate-fade-up mt-10 flex flex-col gap-4 [animation-delay:600ms] sm:flex-row lg:flex-col lg:items-start">
            <ButtonLink href={hero.primaryCta.href} className="w-full sm:w-auto lg:min-w-72">
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink
              href={hero.secondaryCta.href}
              variant="secondary"
              className="w-full sm:w-auto lg:min-w-72"
            >
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>

        {/* Imagery */}
        <div className="relative lg:col-span-7">
          {/* Offset gold frame (decorative) */}
          <div
            aria-hidden
            className="absolute inset-0 translate-x-3 translate-y-3 border border-gold sm:translate-x-5 sm:translate-y-5"
          />

          <div className="relative aspect-[5/6] overflow-hidden bg-sage/20 sm:aspect-[4/3] lg:aspect-[5/4]">
            <Image
              src={hero.mainImage.src}
              alt={hero.mainImage.alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="animate-reveal object-cover object-[50%_60%]"
            />
          </div>

          {/* Small overlapping photograph */}
          <div className="animate-fade-up absolute -bottom-8 -left-3 aspect-[4/5] w-28 overflow-hidden border-[6px] border-ivory bg-sage/20 [animation-delay:800ms] sm:-left-5 sm:w-40 lg:-bottom-8 lg:-left-8 lg:w-52">
            <Image
              src={hero.insetImage.src}
              alt={hero.insetImage.alt}
              fill
              sizes="(min-width: 1024px) 208px, 160px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
