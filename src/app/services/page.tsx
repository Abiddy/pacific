import Image from "next/image";
import type { Metadata } from "next";
import { CheckCircle2, Truck } from "lucide-react";
import { services } from "@/lib/site";
import { CtaBand, PageHeader, PrimaryButton, ServiceIcon } from "@/components/shared";

export const metadata: Metadata = {
  title: "Collision Repair Services",
  description:
    "Auto body repair services in Gardena, CA: collision repair, factory-matched paint, frame straightening, dent and scratch removal, bumper repair and insurance claims. 5-year warranty.",
  openGraph: {
    title: "Collision Repair Services | Pacific Auto Body",
    description: "Collision repair, paint, frame straightening and insurance claims in Gardena, CA.",
  },
};

const included = [
  "Free written estimate",
  "OEM-grade parts and manufacturer repair procedures",
  "Factory color matching and blending",
  "Direct communication with your insurance adjuster",
  "Final inspection and road test",
  "Minimum 5-year warranty",
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Everything your car needs after an accident"
        intro="One shop for the bodywork, the paint, the frame and the insurance paperwork. Every repair is backed by our minimum 5-year warranty."
      />

      <section className="py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1fr_340px]">
          <div className="divide-y divide-line">
            {services.map((s) => (
              <article key={s.slug} id={s.slug} className="grid gap-6 py-10 first:pt-0 sm:grid-cols-[64px_1fr]">
                <span className="grid h-14 w-14 place-items-center rounded-xl bg-navy text-white">
                  <ServiceIcon name={s.icon} className="h-7 w-7" />
                </span>
                <div>
                  <h2 className="text-2xl font-bold md:text-3xl">{s.title}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-muted">{s.long}</p>
                </div>
              </article>
            ))}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-2xl border border-line bg-paper p-7">
              <h2 className="text-xl font-bold">Included with every repair</h2>
              <ul className="mt-5 space-y-3">
                {included.map((i) => (
                  <li key={i} className="flex gap-3 text-ink/85">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" /> {i}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <PrimaryButton href="/contact">Get a Free Estimate</PrimaryButton>
              </div>
            </div>
            <div className="flex gap-4 rounded-2xl bg-navy p-7 text-white">
              <Truck className="h-7 w-7 shrink-0 text-[#7fb0ff]" />
              <div>
                <h2 className="font-bold">Towing available</h2>
                <p className="mt-1 text-sm leading-relaxed text-white/70">
                  Car not drivable? We can arrange towing to our shop during business hours.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/img/wheel.jpg" alt="Technician tightening lug nuts with an impact wrench" fill sizes="340px" className="object-cover" />
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
