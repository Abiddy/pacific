import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  ShieldCheck,
  Clock,
  Truck,
  Languages,
  Camera,
  ClipboardCheck,
  Handshake,
  KeyRound,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { services, site } from "@/lib/site";
import { CtaBand, PrimaryButton, SectionHeading, ServiceIcon } from "@/components/shared";

const years = new Date().getFullYear() - site.since;

const trust = [
  { icon: ShieldCheck, title: "5-Year Minimum Warranty", text: "On every repair we perform" },
  { icon: ClipboardCheck, title: "Free Written Estimates", text: "No obligation, no pressure" },
  { icon: Truck, title: "Towing Available", text: "During business hours" },
  { icon: Languages, title: "Hablamos Español", text: "Clear answers in English or Spanish" },
];

const steps = [
  {
    icon: Camera,
    title: "Show us the damage",
    text: "Drive in, have it towed, or send photos through our estimate form.",
  },
  {
    icon: ClipboardCheck,
    title: "Get a written estimate",
    text: "We inspect the vehicle and walk you through exactly what needs to be done.",
  },
  {
    icon: Handshake,
    title: "We work with your insurer",
    text: "We document everything and deal with your adjuster directly, including supplements.",
  },
  {
    icon: KeyRound,
    title: "Pick up your car",
    text: "We road-test, inspect and clean it, and back the repair with our 5-year warranty.",
  },
];

const gallery = [
  { src: "/img/shop-floor.jpg", alt: "Technician preparing a black sedan inside the Pacific Auto Body shop", className: "md:col-span-2 md:row-span-2" },
  { src: "/img/rear-repair.jpg", alt: "White sedan with rear-end collision damage being repaired" },
  { src: "/img/suv-bay.jpg", alt: "White Toyota SUV in a service bay" },
  { src: "/img/paint-booth.jpg", alt: "Exterior of the Pacific Auto Body collision repair center" },
  { src: "/img/sign.jpg", alt: "Pacific Auto Body Collision Center sign on Western Avenue" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-ink">
        <Image
          src="/img/shop-floor.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-center opacity-45"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-16 md:pb-28 md:pt-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/85">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Family-owned in Gardena since {site.since}
            </span>
            <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              Collision repair, <br className="hidden sm:block" />
              <span className="text-[#7fb0ff]">done right</span> the first time.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 md:text-xl">
              Factory-matched paint, precise frame straightening and hassle-free insurance claims, backed by a minimum
              5-year warranty on every repair.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton href="/contact">Get a Free Estimate</PrimaryButton>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> Call {site.phone}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 text-white backdrop-blur-md md:p-7">
            <div className="flex items-center gap-4">
              <Image src="/img/icar-gold.png" alt="I-CAR Gold Class Collision Repair" width={72} height={66} className="h-16 w-auto" />
              <div>
                <p className="font-display text-lg font-bold">I-CAR Gold Class</p>
                <p className="text-sm text-white/65">Trained to current repair standards</p>
              </div>
            </div>
            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-center">
              <div>
                <dt className="sr-only">Years in business</dt>
                <dd className="font-display text-3xl font-extrabold">{years}+</dd>
                <p className="mt-1 text-xs uppercase tracking-wider text-white/55">Years</p>
              </div>
              <div>
                <dt className="sr-only">Warranty</dt>
                <dd className="font-display text-3xl font-extrabold">5-yr</dd>
                <p className="mt-1 text-xs uppercase tracking-wider text-white/55">Warranty</p>
              </div>
              <div>
                <dt className="sr-only">Estimate cost</dt>
                <dd className="font-display text-3xl font-extrabold">$0</dd>
                <p className="mt-1 text-xs uppercase tracking-wider text-white/55">Estimates</p>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-line px-6 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {trust.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4 py-6 lg:px-6 lg:first:pl-0">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-light text-brand">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-ink">{title}</p>
                <p className="text-sm text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="What we do"
              title="Complete auto body repair under one roof"
              intro="Whether it's a scratched bumper or a car that needs structural work, our technicians handle it start to finish."
            />
            <Link href="/services" className="shrink-0 font-semibold text-brand hover:underline">
              View all services →
            </Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services#${s.slug}`}
                className="group rounded-xl border border-line bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_12px_32px_-16px_rgba(15,39,68,0.35)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-navy text-white transition-colors group-hover:bg-brand">
                  <ServiceIcon name={s.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.short}</p>
                <span className="mt-5 inline-block text-sm font-semibold text-brand">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            center
            eyebrow="How it works"
            title="From accident to back on the road"
            intro="A straightforward process with updates at every step, so you always know where your car is."
          />
          <ol className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-brand bg-white text-brand">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="font-display text-sm font-bold uppercase tracking-widest text-muted">Step {i + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* INSURANCE */}
      <section id="insurance" className="bg-navy py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <div>
            <SectionHeading
              light
              eyebrow="Insurance claims"
              title="It's your car. You choose the shop."
              intro="In California, your insurance company can't require you to use a particular body shop. Choose Pacific Auto Body and we'll handle the claim with your insurer directly."
            />
            <ul className="mt-8 space-y-4">
              {[
                "We work with all major insurance companies",
                "Photo-documented estimates sent straight to your adjuster",
                "Hidden damage found during repair? We handle the supplement",
                "Customer-pay and deductible questions answered upfront",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-white/85">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#7fb0ff]" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <PrimaryButton href="/contact">Start Your Claim Estimate</PrimaryButton>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/img/rear-repair.jpg"
                alt="Technician working on a white sedan with rear collision damage"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-xl bg-white p-5 shadow-xl sm:left-auto sm:right-8 sm:w-72">
              <p className="text-sm font-semibold text-muted">Repair warranty</p>
              <p className="font-display text-2xl font-extrabold text-ink">5 years minimum</p>
              <p className="mt-1 text-sm text-muted">Covering every repair we perform.</p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR SHOP */}
      <section id="our-shop" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our shop"
              title="Real people. Real work. Right here on Western Ave."
              intro="Our technicians, our bays and our sign. Stop by and see the shop for yourself."
            />
            <Link href="/about" className="shrink-0 font-semibold text-brand hover:underline">
              About our family business →
            </Link>
          </div>
          <div className="mt-12 grid auto-rows-[220px] gap-4 md:grid-cols-4 md:auto-rows-[240px]">
            {gallery.map((g) => (
              <div key={g.src} className={`relative overflow-hidden rounded-xl bg-paper ${g.className ?? ""}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-[1.03]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-2xl border border-line bg-white p-8 md:p-10">
            <SectionHeading eyebrow="Visit us" title="Easy to find in Gardena" />
            <div className="mt-8 space-y-6">
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="flex gap-4 group">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand" />
                <span>
                  <span className="block font-semibold text-ink group-hover:text-brand">{site.street}</span>
                  <span className="text-muted">
                    {site.city}, {site.region} {site.zip}
                  </span>
                </span>
              </a>
              <a href={site.phoneHref} className="flex gap-4 group">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-brand" />
                <span>
                  <span className="block font-semibold text-ink group-hover:text-brand">{site.phone}</span>
                  <span className="text-muted">Call or text</span>
                </span>
              </a>
              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-brand" />
                <dl className="w-full space-y-2">
                  {site.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4 border-b border-line pb-2 last:border-0">
                      <dt className="text-muted">{h.days}</dt>
                      <dd className="font-semibold text-ink">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
          <div className="min-h-[360px] overflow-hidden rounded-2xl border border-line">
            <iframe
              title="Map to Pacific Auto Body"
              src={site.mapsEmbed}
              className="h-full min-h-[360px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
