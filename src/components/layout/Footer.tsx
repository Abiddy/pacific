import Link from "next/link";
import { Phone, MapPin, Mail } from "lucide-react";
import { nav, services, site } from "@/lib/site";
import { Logo } from "./Navbar";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <Logo light />
          <p className="max-w-xs text-sm leading-relaxed">
            Family-owned collision repair in Gardena since {site.since}. Honest estimates, factory-quality repairs and a
            minimum 5-year warranty.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">Services</h2>
          <ul className="space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">Hours</h2>
          <ul className="space-y-2.5 text-sm">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                <span>{h.days}</span>
                <span className="text-white">{h.time}</span>
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.href} className="inline-block pr-4">
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">Visit or call</h2>
          <ul className="space-y-4 text-sm">
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-white">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>
                  {site.street}
                  <br />
                  {site.city}, {site.region} {site.zip}
                </span>
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="flex items-center gap-3 font-semibold text-white hover:text-brand">
                <Phone className="h-4 w-4 text-brand" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-white">
                <Mail className="h-4 w-4 text-brand" /> {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} Pacific Auto Body. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <Link href="/accessibility" className="hover:text-white">Accessibility</Link>
            <span>Site by Devly Studios</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
