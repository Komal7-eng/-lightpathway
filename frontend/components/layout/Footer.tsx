import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { footer } from "@/content/footer";
import { whatsappLink } from "@/lib/whatsapp";

const linkClass =
  "group inline-flex items-center gap-2 text-ivory/85 transition-colors duration-500 ease-luxe hover:text-gold";
const underline =
  "relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-500 after:ease-luxe group-hover:after:w-full";

/**
 * Site footer: deep botanical green, ivory type, gold accents.
 * WhatsApp and Email appear only when real values exist in content/footer.ts
 * (and .env.local for WhatsApp). Until then nothing is shown for them.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  const whatsapp = whatsappLink(footer.whatsapp.message);
  const email = footer.email.address.trim();

  return (
    <footer className="bg-botanical text-ivory">
      <div className="container-page pt-20 pb-10 lg:pt-28">
        <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-block font-heading text-3xl tracking-[0.08em] text-ivory transition-colors duration-500 ease-luxe hover:text-gold sm:text-4xl"
            >
              {footer.brand}
            </Link>
            <span aria-hidden className="mt-6 block h-px w-16 bg-gold" />
            <p className="mt-6 max-w-sm text-base leading-7 text-ivory/80">
              {footer.tagline}
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
            <p className="text-[0.72rem] font-bold tracking-[0.2em] text-gold uppercase">
              {footer.exploreLabel}
            </p>
            <ul className="mt-6 grid list-none gap-3 p-0 text-base">
              {footer.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    <span className={underline}>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div className="lg:col-span-3">
            <p className="text-[0.72rem] font-bold tracking-[0.2em] text-gold uppercase">
              {footer.connectLabel}
            </p>
            <ul className="mt-6 grid list-none gap-3 p-0 text-base">
              <li>
                <a
                  href={footer.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <span className={underline}>
                    <span className="sr-only">Instagram: </span>
                    {footer.instagram.handle}
                  </span>
                  <ArrowUpRight aria-hidden className="size-4 text-gold" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              {whatsapp && (
                <li>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <span className={underline}>
                      <span className="sr-only">WhatsApp: </span>
                      {footer.whatsapp.number}
                    </span>
                    <ArrowUpRight aria-hidden className="size-4 text-gold" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`} className={linkClass}>
                    <span className={underline}>
                      <span className="sr-only">Email: </span>
                      {email}
                    </span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-gold/40 pt-6 text-sm text-ivory/70 lg:mt-24">
          <p>
            &copy; {year} {footer.brand}. {footer.legal}
          </p>
        </div>
      </div>
    </footer>
  );
}
