import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "./Navbar";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 py-12 text-center sm:px-8 lg:flex-row lg:justify-between lg:text-left">
        <Logo light />
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-7 gap-y-3">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="tagline !text-[0.72rem] text-white hover:text-sun">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="text-sm text-white/70">
          <a href={site.phoneHref} className="block font-semibold text-sun">
            {site.phone}
          </a>
          <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-white">
            {site.street}, {site.city}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/50">
        © {site.since}–{year} Pacific Auto Body. All rights reserved. ·{" "}
        <Link href="/privacy" className="hover:text-white">Privacy</Link> ·{" "}
        <Link href="/terms" className="hover:text-white">Terms</Link> ·{" "}
        <Link href="/accessibility" className="hover:text-white">Accessibility</Link>
      </div>
    </footer>
  );
}
