"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X, MapPin, Clock } from "lucide-react";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden
        className={cn(
          "grid h-10 w-10 place-items-center rounded-lg font-display text-lg font-extrabold",
          light ? "bg-white text-navy" : "bg-navy text-white"
        )}
      >
        P
      </span>
      <span className="leading-none">
        <span className={cn("block font-display text-[1.05rem] font-extrabold tracking-tight", light ? "text-white" : "text-ink")}>
          PACIFIC AUTO BODY
        </span>
        <span className={cn("mt-1 block text-[0.65rem] font-semibold uppercase tracking-[0.2em]", light ? "text-white/60" : "text-muted")}>
          Collision Center · Gardena
        </span>
      </span>
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-ink text-white/75 md:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6 text-[0.8rem]">
          <div className="flex items-center gap-6">
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white">
              <MapPin className="h-3.5 w-3.5" /> {site.street}, {site.city}, {site.region}
            </a>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> Mon–Fri 8–5 · Sat 8–12
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span>Hablamos Español</span>
            <span className="text-white">Free estimates · Towing available</span>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "border-b bg-white/95 backdrop-blur transition-shadow",
          scrolled ? "border-line shadow-[0_6px_24px_-12px_rgba(10,22,38,0.25)]" : "border-transparent"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6">
          <Link href="/" aria-label="Pacific Auto Body home">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[0.95rem] font-medium text-ink/75 transition-colors hover:text-brand",
                  pathname === item.href && "text-brand"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a href={site.phoneHref} className="flex items-center gap-2 font-semibold text-ink hover:text-brand">
              <Phone className="h-4 w-4 text-brand" />
              {site.phone}
            </a>
            <Link
              href="/contact"
              className="rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
            >
              Free Estimate
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={site.phoneHref}
              aria-label={`Call ${site.phone}`}
              className="grid h-11 w-11 place-items-center rounded-lg bg-brand text-white"
            >
              <Phone className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-lg border border-line text-ink"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-white lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col px-6 py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 font-display text-xl font-semibold text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="space-y-3 px-6 pb-10">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block rounded-lg bg-brand py-4 text-center font-semibold text-white"
            >
              Get a Free Estimate
            </Link>
            <a href={site.phoneHref} className="block rounded-lg border border-line py-4 text-center font-semibold text-ink">
              Call {site.phone}
            </a>
            <p className="pt-4 text-sm text-muted">
              {site.street}, {site.city}, {site.region} {site.zip}
              <br />
              Mon–Fri 8–5 · Sat 8–12 · Hablamos Español
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
