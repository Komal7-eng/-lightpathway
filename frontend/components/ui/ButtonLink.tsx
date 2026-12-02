import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

const base =
  "group inline-flex min-h-12 items-center justify-center gap-3 px-5 py-4 text-[0.72rem] font-bold tracking-[0.16em] whitespace-nowrap uppercase transition-colors duration-500 ease-luxe sm:px-8 sm:text-[0.78rem] sm:tracking-[0.2em]";

const variants = {
  primary: "bg-botanical text-ivory hover:bg-gold hover:text-botanical",
  secondary:
    "border border-botanical/40 text-botanical hover:border-gold hover:bg-gold/10",
} as const;

/** Square-cornered call-to-action that is always a real link. */
export default function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      <ArrowRight
        aria-hidden
        size={16}
        strokeWidth={1.5}
        className="transition-transform duration-500 ease-luxe group-hover:translate-x-1"
      />
    </Link>
  );
}
