"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 40 28" className="h-7 w-10 shrink-0" aria-hidden>
        <path d="M2 18c5-9 11-13 18-13 6 0 10 3 12 7-4-2-8-2-11 1 5 0 9 2 12 6-6-3-13-3-19 1-4 2-8 2-12-2z" fill="#ec6a32" />
        <path d="M4 24c6-3 12-3 18 0s12 3 16 0" stroke="#ec6a32" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
      <span className="leading-none">
        <span className={cn("block font-display text-[1.6rem] leading-none tracking-wide", light ? "text-white" : "text-ink")}>
          PACIFIC
        </span>
        <span className={cn("block text-[0.55rem] font-semibold tracking-[0.32em]", light ? "text-white/70" : "text-ink/70")}>
          AUTO BODY
        </span>
      </span>
    </span>
  );
}

function Burger({ open, className }: { open: boolean; className?: string }) {
  return (
    <span className={cn("relative block h-4 w-7", className)} aria-hidden>
      <span className={cn("absolute left-0 h-[3px] w-full rounded bg-current transition-all", open ? "top-1.5 rotate-45" : "top-0")} />
      <span className={cn("absolute left-0 top-1.5 h-[3px] w-full rounded bg-current transition-opacity", open && "opacity-0")} />
      <span className={cn("absolute left-0 h-[3px] w-full rounded bg-current transition-all", open ? "top-1.5 -rotate-45" : "top-3")} />
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  // On the homepage (desktop, top of page) the header floats over the split hero.
  const overHero = isHome && !scrolled && !open;

  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
        isHome ? "fixed" : "sticky",
        overHero ? "bg-cream lg:bg-transparent" : "bg-cream shadow-[0_1px_0_rgba(0,0,0,0.08)]"
      )}
    >
      <div className="mx-auto flex h-[68px] items-center justify-between px-5 sm:px-8 lg:h-[88px] lg:px-14">
        <div className="flex items-center gap-12 2xl:gap-16">
        <Link href="/" aria-label="Pacific Auto Body home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 xl:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-ink transition-colors hover:text-orange"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        </div>

        <div className="flex items-center gap-4 lg:gap-8">
          <a
            href={site.phoneHref}
            className={cn(
              "hidden font-semibold tracking-wide transition-colors sm:block",
              overHero ? "lg:text-sun text-ink" : "text-ink hover:text-orange"
            )}
          >
            {site.phone}
          </a>
          <Link href="/contact" className="btn btn-dark hidden !min-h-[44px] !px-5 2xl:inline-flex">
            Free Estimate
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "grid h-11 w-11 place-items-center rounded-full xl:hidden",
              overHero ? "text-ink lg:text-sun" : "text-ink"
            )}
          >
            <Burger open={open} />
          </button>
        </div>
      </div>

      {/* Full-screen mobile menu */}
      <div
        id="site-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto bg-ink text-white lg:top-[88px] xl:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col px-5 pt-6 sm:px-8">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-[2.6rem] leading-none"
            >
              <span className="font-sans text-xs font-semibold text-orange">0{i + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-3 px-5 py-8 sm:px-8">
          <Link href="/contact" onClick={() => setOpen(false)} className="btn w-full bg-orange text-white">
            Get a Free Estimate
          </Link>
          <a href={site.phoneHref} className="btn btn-light w-full">
            Call {site.phone}
          </a>
          <p className="pt-4 text-sm leading-relaxed text-white/60">
            {site.street}, {site.city}, {site.region} {site.zip}
            <br />
            Mon–Fri 8–5 · Sat 8–12 · Hablamos Español
          </p>
        </div>
      </div>
    </header>
  );
}
