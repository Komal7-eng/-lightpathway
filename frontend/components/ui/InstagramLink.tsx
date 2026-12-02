import { ArrowRight, ArrowUpRight } from "lucide-react";
import { business } from "@/content/business";

type InstagramLinkProps = {
  /** "text" is an editorial link; "button" is the solid green button. */
  variant?: "text" | "button";
  label?: string;
  className?: string;
};

/**
 * Link to the LightPathWay Instagram profile, where all enquiries and
 * bookings are handled. Instagram cannot pre-fill message text from a link,
 * so this opens the profile and never pretends otherwise.
 */
export default function InstagramLink({
  variant = "text",
  label = "Enquire on Instagram",
  className = "",
}: InstagramLinkProps) {
  const common = {
    href: business.instagram.url,
    target: "_blank",
    rel: "noopener noreferrer",
  } as const;

  if (variant === "button") {
    return (
      <a
        {...common}
        className={`group inline-flex min-h-12 items-center justify-center gap-3 bg-botanical px-6 py-4 text-[0.72rem] font-bold tracking-[0.16em] whitespace-nowrap text-ivory uppercase transition-colors duration-500 ease-luxe hover:bg-gold hover:text-botanical sm:px-8 sm:text-[0.78rem] sm:tracking-[0.2em] ${className}`}
      >
        {label}
        <span className="sr-only">(opens Instagram in a new tab)</span>
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
        />
      </a>
    );
  }

  return (
    <a
      {...common}
      className={`group inline-flex min-h-11 items-center gap-3 text-[0.72rem] font-bold tracking-[0.2em] text-botanical uppercase ${className}`}
    >
      {label}
      <span
        aria-hidden
        className="h-px w-8 bg-gold transition-all duration-500 ease-luxe group-hover:w-16"
      />
      <ArrowUpRight aria-hidden className="size-4 text-gold" />
      <span className="sr-only">(opens Instagram in a new tab)</span>
    </a>
  );
}
