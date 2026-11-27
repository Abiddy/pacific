import Image from "next/image";
import type { Metadata } from "next";
import { Users, History, ShieldCheck, Languages } from "lucide-react";
import { site } from "@/lib/site";
import { CtaBand, PageHeader, PrimaryButton, SectionHeading } from "@/components/shared";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Pacific Auto Body is a family-owned collision repair shop in Gardena, CA, serving the South Bay since 2001 with honest estimates and quality repairs.",
  openGraph: {
    title: "About Pacific Auto Body | Family Owned Since 2001",
    description: "A family-owned collision repair shop serving Gardena and the South Bay since 2001.",
  },
};

const values = [
  { icon: History, title: `Serving the South Bay since ${site.since}`, text: "Decades of local experience repairing every make and model on the road in LA." },
  { icon: Users, title: "Family owned and operated", text: "When you call, you talk to people who care about the shop's name, because it's theirs." },
  { icon: ShieldCheck, title: "Work we stand behind", text: "A minimum 5-year warranty on every repair. If something isn't right, we make it right." },
  { icon: Languages, title: "English y Español", text: "Clear communication in both languages from estimate to pickup." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A family shop Gardena has trusted for over two decades"
        intro="Pacific Auto Body started as a small local shop on Western Avenue. We've grown, but the way we work hasn't changed: honest estimates, careful repairs and treating every car like our own."
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl">
              <Image src="/img/shop-floor.jpg" alt="Inside the Pacific Auto Body repair shop" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Image src="/img/sign.jpg" alt="Pacific Auto Body Collision Center sign" fill sizes="25vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Image src="/img/suv-bay.jpg" alt="SUV in a Pacific Auto Body service bay" fill sizes="25vw" className="object-cover" />
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Our story"
              title="Built on honesty and craftsmanship"
              intro="An accident is stressful enough. Our job is to make the repair the easy part: a clear estimate, straight answers about your insurance, and a car that comes back looking and driving the way it should."
            />
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Our technicians handle everything from minor dents to structural frame work, with factory-matched paint and
              manufacturer repair procedures. And because we're a family business, our reputation in Gardena is on every
              car that leaves the lot.
            </p>
            <div className="mt-8">
              <PrimaryButton href="/contact">Get a Free Estimate</PrimaryButton>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading center eyebrow="Why Pacific" title="What you can count on" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-line bg-white p-7">
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand-light text-brand">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
