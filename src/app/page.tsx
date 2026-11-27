import Image from "next/image";
import Link from "next/link";
import { Phone, Plus, MapPin } from "lucide-react";
import { faqs, services, site } from "@/lib/site";

const years = new Date().getFullYear() - site.since;

const makes = ["Toyota", "Honda", "Ford", "Chevy", "Nissan", "Tesla", "BMW", "Lexus"];

const ring = [
  { label: "Collision Repair", color: "#e3fbcc", text: "text-mint", pos: "left-10 top-12" },
  { label: "Paint & Refinish", color: "#bdeefb", text: "text-sky", pos: "right-10 top-12" },
  { label: "Frame Straightening", color: "#f0a382", text: "text-peach", pos: "right-10 bottom-24" },
  { label: "Insurance Claims", color: "#fbe9ae", text: "text-butter", pos: "left-10 bottom-24" },
];

const insurance = [
  { title: "Any insurer", text: "We work with all major insurance companies, and customer-pay jobs too." },
  { title: "Straight to your adjuster", text: "Photo-documented estimates sent directly, so you're not stuck in the middle." },
  { title: "Hidden damage handled", text: "Find more damage once it's apart? We file the supplement with your insurer." },
  { title: "5-year warranty", text: "Every repair we perform is backed by our minimum 5-year warranty." },
];

const steps = [
  { title: "Show us the damage", text: "Drive in, get towed, or send photos through our estimate form." },
  { title: "Get a free estimate", text: "We inspect it and walk you through exactly what needs to be done." },
  { title: "We handle insurance", text: "We work with your adjuster directly, start to finish." },
  { title: "Drive away happy", text: "Inspected, cleaned and backed by our 5-year warranty." },
];

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-7 w-7 fill-orange ${className}`} aria-hidden>
      <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.6 7L12 17.5 5.8 21.2l1.6-7L2 9.5l7.1-.6z" />
    </svg>
  );
}

/** Services donut: plain SVG so it scales crisply on any screen. */
function Donut() {
  const r = 80;
  const c = 2 * Math.PI * r;
  const parts = [0.2, 0.3, 0.27, 0.23];
  let offset = 0;
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90" aria-hidden>
      {parts.map((p, i) => {
        const el = (
          <circle
            key={i}
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke={ring[i].color}
            strokeWidth="26"
            strokeDasharray={`${p * c} ${c}`}
            strokeDashoffset={-offset * c}
          />
        );
        offset += p;
        return el;
      })}
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="grid lg:min-h-[100svh] lg:grid-cols-2">
        <div className="flex flex-col bg-cream px-5 pb-8 pt-[100px] sm:px-8 sm:pt-[120px] lg:px-14 lg:pb-10 lg:pt-[150px]">
          <div className="lg:my-auto">
            <p className="tagline text-ink/60">Family-owned collision center · Since {site.since}</p>
            <h1 className="text-hero mt-4 text-ink">
              Pacific
              <br />
              <span className="text-orange">Auto Body</span>
            </h1>
            <p className="mt-6 max-w-[34rem] text-[0.98rem] leading-relaxed text-ink/80 sm:text-base">
              Gardena&apos;s trusted neighborhood body shop for honest estimates and quality collision repair. From
              scratched bumpers to frame damage, we bring your car back to factory condition with matched paint,
              insurance handled for you, and a minimum 5-year warranty. No runaround, no stress.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link href="/contact" className="btn btn-dark">
                Get a Free Estimate
              </Link>
              <a href={site.phoneHref} className="btn btn-outline">
                <Phone className="h-4 w-4" /> Call {site.phone}
              </a>
            </div>
          </div>

          <div className="mt-10 border-t border-ink/10 pt-6 lg:mt-12">
            <p className="tagline mb-3 text-ink/50">We repair every make &amp; model</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 font-display text-xl text-ink/35 sm:text-2xl">
              {makes.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden bg-night sm:aspect-[16/10] lg:aspect-auto">
          <Image
            src="/img/shop-floor.jpg"
            alt="Technician working on a black sedan inside the Pacific Auto Body shop"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover saturate-[0.8]"
          />
          <div aria-hidden className="absolute inset-0 bg-[#0d3b4f]/40 mix-blend-multiply" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent" />
          <div className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8">
            <div className="relative px-6 py-4 text-right text-white">
              <svg viewBox="0 0 220 70" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
                <ellipse cx="110" cy="37" rx="104" ry="28" fill="none" stroke="#f3d55b" strokeWidth="2" transform="rotate(-6 110 35)" />
              </svg>
              <p className="tagline relative !text-[0.65rem] sm:!text-[0.72rem]">
                Gardena&apos;s trusted choice
                <br />
                for collision repair
              </p>
            </div>
          </div>
          <div className="absolute left-5 top-5 rounded-full bg-cream px-4 py-2 sm:left-8 sm:top-8 lg:hidden">
            <p className="tagline !text-[0.65rem] text-ink">{years}+ years · 5-yr warranty</p>
          </div>
        </div>
      </section>

      {/* ───────────── SERVICES ───────────── */}
      <section id="services" className="grid lg:grid-cols-2">
        <div className="relative flex flex-col items-center justify-center bg-ink px-5 py-14 text-white sm:px-8 lg:min-h-[720px] lg:py-20">
          {ring.map((r) => (
            <span
              key={r.label}
              className={`tagline absolute hidden lg:block ${r.pos} ${r.text}`}
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              aria-hidden
            >
              {r.label}
            </span>
          ))}

          <div className="relative aspect-square w-[min(78vw,340px)] lg:w-[400px]">
            <Donut />
            <p className="absolute inset-[22%] flex items-center justify-center text-center text-[0.82rem] leading-relaxed text-white/90 sm:text-[0.95rem]">
              Complete collision care you can rely on. From scratches to frame work, we do it right.
            </p>
          </div>

          <ul className="mt-8 grid w-full max-w-sm grid-cols-2 gap-x-4 gap-y-3 lg:hidden">
            {ring.map((r) => (
              <li key={r.label} className="flex items-center gap-2 text-sm">
                <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: r.color }} />
                {r.label}
              </li>
            ))}
          </ul>

          <p className="mt-10 text-center font-display text-lg tracking-wide lg:absolute lg:bottom-10 lg:mt-0">
            MON – FRI <span className="text-orange">•</span> 8:00 A.M. – 5:00 P.M.
            <span className="mx-2 text-orange">•</span>SAT 8 – 12
          </p>
        </div>

        <div className="flex flex-col items-center bg-mint px-5 py-14 text-center sm:px-8 lg:min-h-[720px] lg:px-16 lg:py-20">
          <div className="my-auto flex flex-col items-center">
            <Star />
            <h2 className="text-section mt-3">Services</h2>
            <p className="mt-6 max-w-xl leading-relaxed text-ink/80">
              At Pacific Auto Body, we handle everything after an accident under one roof. Our technicians restore
              structure, shape and finish using OEM-grade parts and manufacturer repair procedures.
            </p>
            <ul className="mt-8 grid w-full max-w-xl gap-2.5 text-left sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.title} className="rounded-2xl bg-white/55 px-4 py-3">
                  <p className="font-semibold">{s.title}</p>
                  <p className="text-sm text-ink/70">{s.text}</p>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-dark mt-9">
              Get a Free Estimate
            </Link>
          </div>
          <p className="tagline mt-12 text-ink/60">Drive it in bent. Drive it out right.</p>
        </div>
      </section>

      {/* ───────────── ABOUT ───────────── */}
      <section id="about" className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-blush px-5 py-14 sm:px-8 lg:px-16 lg:py-24">
          <h2 className="text-section">About Us</h2>
          <div className="mt-6 max-w-xl space-y-4 leading-relaxed text-ink/80">
            <p>
              Pacific Auto Body has been a family-owned shop on Western Avenue since {site.since}. What started as a
              small local garage has grown into a full collision center, but the idea hasn&apos;t changed: treat every
              customer like a neighbor and every car like our own.
            </p>
            <p>
              Our technicians handle everything from door dings to structural frame work, with factory-matched paint
              and honest, upfront estimates. And because our name is on the sign, our reputation leaves the lot with
              every car.
            </p>
            <p>We speak English and Spanish, so you always get clear answers.</p>
          </div>
          <dl className="mt-8 grid max-w-md grid-cols-3 gap-4">
            {[
              [`${years}+`, "Years"],
              ["5-yr", "Warranty"],
              ["$0", "Estimates"],
            ].map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse">
                <dt className="tagline mt-1 text-ink/60">{l}</dt>
                <dd className="font-display text-4xl sm:text-5xl">{n}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-9">
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
              <MapPin className="h-4 w-4" /> Visit the Shop
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[640px]">
          <Image
            src="/img/sign.jpg"
            alt="The Pacific Auto Body Collision Center sign on Western Avenue in Gardena"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-right"
          />
        </div>
      </section>

      {/* ───────────── INSURANCE ───────────── */}
      <section id="insurance" className="bg-night px-5 py-16 text-white sm:px-8 lg:px-14 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-section">Your Car. Your Choice.</h2>
            <p className="mt-5 leading-relaxed text-white/75">
              In California, your insurance company can&apos;t require you to use a particular body shop. Choose
              Pacific Auto Body and we&apos;ll deal with your insurer for you.
            </p>
          </div>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4 lg:rounded-none lg:bg-transparent">
            {insurance.map((item, i) => (
              <li key={item.title} className={`bg-night p-6 lg:px-8 lg:py-2 ${i > 0 ? "lg:border-l lg:border-white/15" : ""}`}>
                <p className="font-display text-2xl text-sun">{item.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{item.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Link href="/contact" className="btn btn-light">
              Start Your Claim Estimate
            </Link>
            <a href={site.phoneHref} className="btn border-2 border-white text-white hover:bg-white hover:text-ink">
              Talk to Us
            </a>
          </div>
        </div>
      </section>

      {/* ───────────── HOW IT WORKS ───────────── */}
      <section className="grid lg:grid-cols-2">
        <div className="relative order-2 aspect-[4/3] sm:aspect-[16/10] lg:order-1 lg:aspect-auto lg:min-h-[640px]">
          <Image
            src="/img/rear-repair.jpg"
            alt="Technician repairing a white sedan with rear collision damage"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="order-1 flex flex-col justify-center bg-sky px-5 py-14 sm:px-8 lg:order-2 lg:px-16 lg:py-24">
          <h2 className="text-section">How It Works</h2>
          <p className="mt-6 max-w-xl leading-relaxed text-ink/80">
            Getting your car fixed after an accident shouldn&apos;t be another headache. Here&apos;s how we get you back on
            the road in four easy steps:
          </p>
          <ol className="mt-8 max-w-xl space-y-5">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink font-display text-lg text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{s.title}</p>
                  <p className="text-sm leading-relaxed text-ink/75">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-9">
            <Link href="/contact" className="btn btn-dark">
              Start With Step 1
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section id="faq" className="grid lg:grid-cols-2">
        <div className="flex flex-col items-center bg-lilac px-5 py-14 text-center sm:px-8 lg:px-16 lg:py-24">
          <div className="my-auto flex flex-col items-center">
            <Star />
            <h2 className="text-section mt-3">F.A.Q.</h2>
            <p className="mt-6 max-w-md leading-relaxed text-ink/80">
              Questions about insurance, warranties or what happens next? Here are the answers people ask us most. If
              you don&apos;t see yours, call or text and a real person at the shop will help.
            </p>
            <a href={site.smsHref} className="btn btn-dark mt-8">
              Ask a Question
            </a>
          </div>
          <p className="tagline mt-12 text-ink/60">We&apos;re always here to help you out.</p>
        </div>
        <div className="bg-ink px-5 py-10 sm:px-8 lg:px-16 lg:py-20">
          <div className="divide-y divide-white/15">
            {faqs.map((f, i) => (
              <details key={f.q} className="group py-1" open={i === 0}>
                <summary className="flex min-h-[56px] items-center justify-between gap-4 py-3">
                  <span className="font-display text-xl leading-snug tracking-wide text-sun sm:text-2xl">{f.q}</span>
                  <Plus className="faq-icon h-5 w-5 shrink-0 text-sun transition-transform" aria-hidden />
                </summary>
                <p className="pb-5 pr-8 text-[0.95rem] leading-relaxed text-white/80">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── VISIT ───────────── */}
      <section className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-butter px-5 py-14 sm:px-8 lg:px-16 lg:py-24">
          <h2 className="text-section">Visit The Shop</h2>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 block text-lg font-semibold underline decoration-orange decoration-2 underline-offset-4"
          >
            {site.street}, {site.city}, {site.region} {site.zip}
          </a>
          <dl className="mt-8 max-w-md divide-y divide-ink/15 border-y border-ink/15">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 py-3">
                <dt className="text-ink/70">{h.days}</dt>
                <dd className="font-semibold">{h.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-ink/70">Towing available during business hours · Hablamos Español</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-dark">
              Get Directions
            </a>
            <a href={site.phoneHref} className="btn btn-outline">
              Call {site.phone}
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] bg-cream sm:aspect-[16/10] lg:aspect-auto lg:min-h-[560px]">
          <iframe
            title="Map showing Pacific Auto Body in Gardena"
            src={site.mapsEmbed}
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
