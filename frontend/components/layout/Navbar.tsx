"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { mainNav, siteConfig } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const skipRef = useRef<HTMLAnchorElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Close the menu and hand keyboard focus back to the menu button
  const closeMenu = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Detect "scrolled past the top" with an observer (no scroll listener needed)
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) =>
      setScrolled(!entry.isIntersecting),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // While the mobile menu is open:
  // - lock page scroll
  // - make the page behind it inert (no focus, hidden from screen readers)
  // - keep Tab / Shift+Tab inside the menu (focus trap)
  // - close on Escape, and if the window grows to desktop size
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const page = document.getElementById("main-content");
    const skip = skipRef.current;
    if (page) page.inert = true;
    if (skip) skip.inert = true;

    firstLinkRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== "Tab") return;

      // Everything keyboard-reachable while the menu is open, in visual order
      const focusable = [
        logoRef.current,
        toggleRef.current,
        ...Array.from(
          panelRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? [],
        ),
      ].filter((el): el is HTMLAnchorElement | HTMLButtonElement => el !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (e.shiftKey && (current === first || !focusable.includes(current as never))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (current === last || !focusable.includes(current as never))) {
        e.preventDefault();
        first.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false);

    document.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (page) page.inert = false;
      if (skip) skip.inert = false;
      document.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onChange);
    };
  }, [open, closeMenu]);

  const solid = scrolled && !open;
  const fade = reduceMotion ? 0 : 0.5;

  return (
    <>
      {/* Invisible marker at the top of the page used by the scroll observer */}
      <div
        ref={sentinelRef}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 h-2 w-full"
      />

      <a
        ref={skipRef}
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-botanical focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ease-luxe ${
          solid
            ? "border-gold/40 bg-ivory/90 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="container-page flex h-20 items-center justify-between">
          <Link
            ref={logoRef}
            href="/"
            onClick={() => open && closeMenu()}
            className={`font-heading text-xl tracking-[0.14em] transition-colors duration-500 ease-luxe sm:text-2xl ${
              open ? "text-ivory" : "text-botanical"
            }`}
          >
            {siteConfig.name}
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative block py-2 text-[0.78rem] font-bold tracking-[0.2em] uppercase transition-colors duration-500 ease-luxe ${
                        active
                          ? "text-botanical"
                          : "text-ink/70 hover:text-botanical"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gold transition-transform duration-500 ease-luxe ${
                          active
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile menu button */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => (open ? closeMenu() : setOpen(true))}
            aria-expanded={open}
            aria-haspopup="dialog"
            aria-controls={open ? "mobile-menu" : undefined}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`-mr-2 p-2 transition-colors duration-500 ease-luxe lg:hidden ${
              open ? "text-ivory hover:text-gold" : "text-botanical hover:text-gold"
            }`}
          >
            {open ? <X size={26} strokeWidth={1.25} /> : <Menu size={26} strokeWidth={1.25} />}
          </button>
        </div>
      </header>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: fade, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-botanical px-8 pt-20 pb-12 sm:px-14 lg:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {mainNav.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: fade,
                        delay: reduceMotion ? 0 : 0.08 + i * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="border-b border-ivory/10"
                    >
                      <Link
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-baseline justify-between py-4 font-heading text-2xl tracking-[0.08em] transition-colors duration-300 sm:text-3xl ${
                          active ? "text-gold" : "text-ivory hover:text-gold"
                        }`}
                      >
                        {item.label}
                        {active ? (
                          <span aria-hidden className="h-px w-8 bg-gold" />
                        ) : null}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
