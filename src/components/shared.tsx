export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="bg-cream px-5 pb-10 pt-10 sm:px-8 lg:px-14 lg:pb-14 lg:pt-16">
      <div className="mx-auto max-w-7xl">
        <p className="tagline text-orange">{eyebrow}</p>
        <h1 className="text-hero mt-3 max-w-4xl text-ink">{title}</h1>
        <p className="mt-6 max-w-2xl leading-relaxed text-ink/75">{intro}</p>
      </div>
    </section>
  );
}
