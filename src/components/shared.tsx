import Link from "next/link";
import { Car, SprayCan, Ruler, Sparkles, ShieldCheck, FileText, Phone, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

const icons = {
  car: Car,
  spray: SprayCan,
  ruler: Ruler,
  sparkle: Sparkles,
  shield: ShieldCheck,
  file: FileText,
} as const;

export function ServiceIcon({ name, className }: { name: keyof typeof icons; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden />;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className={`eyebrow ${light ? "!text-white/70" : ""}`}>{eyebrow}</span>
      <h2 className={`mt-4 text-3xl font-bold leading-[1.1] sm:text-4xl md:text-[2.75rem] ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/70" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}

export function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-7 py-4 font-semibold text-white shadow-lg shadow-brand/20 transition-colors hover:bg-brand-dark"
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function CtaBand() {
  return (
    <section className="bg-brand">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-14 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold text-white md:text-4xl">Been in an accident? Start with a free estimate.</h2>
          <p className="mt-3 text-lg text-white/80">
            Send us a few photos or stop by. No appointment needed for estimates during business hours.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-lg bg-white px-7 py-4 text-center font-semibold text-brand transition-colors hover:bg-brand-light"
          >
            Request an Estimate
          </Link>
          <a
            href={site.phoneHref}
            className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/40 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Phone className="h-4 w-4" /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-24">
        <span className="eyebrow !text-white/70">{eyebrow}</span>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.05] text-white md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</p>
      </div>
    </section>
  );
}
