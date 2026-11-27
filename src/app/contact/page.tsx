"use client";

import { useRef, useState } from "react";
import { CheckCircle2, AlertCircle, Upload, X, Phone, MapPin, Clock, MessageSquare, Loader2 } from "lucide-react";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/shared";
import { cn } from "@/lib/utils";

type FileKey = "vinPicture" | "damagedArea1" | "damagedArea2";

const uploads: { id: FileKey; label: string }[] = [
  { id: "damagedArea1", label: "Damage photo 1" },
  { id: "damagedArea2", label: "Damage photo 2" },
  { id: "vinPicture", label: "VIN / registration" },
];

const required = [
  { name: "first-name", label: "First name" },
  { name: "last-name", label: "Last name" },
  { name: "email", label: "Email" },
  { name: "phone", label: "Phone" },
  { name: "vehicle-make", label: "Make" },
  { name: "vehicle-model", label: "Model" },
  { name: "vehicle-year", label: "Year" },
];

function Field({
  id,
  label,
  error,
  optional,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { id: string; label: string; error?: string; optional?: boolean }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label} {optional ? <span className="font-normal text-muted">(optional)</span> : <span className="text-red-600">*</span>}
      </label>
      <input
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "h-12 w-full rounded-lg border bg-white px-4 text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/15",
          error ? "border-red-500" : "border-line"
        )}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<Record<FileKey, File | null>>({
    vinPicture: null,
    damagedArea1: null,
    damagedArea2: null,
  });

  const validate = (fd: FormData) => {
    const e: Record<string, string> = {};
    required.forEach((f) => {
      if (!String(fd.get(f.name) ?? "").trim()) e[f.name] = `${f.label} is required`;
    });
    const email = String(fd.get("email") ?? "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
    const vin = String(fd.get("vin") ?? "").trim();
    if (vin && vin.length !== 17) e.vin = "A VIN is exactly 17 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    setStatus("idle");
    const fd = new FormData(ev.currentTarget);
    if (!validate(fd)) {
      requestAnimationFrame(() => {
        const el = document.querySelector('[aria-invalid="true"]');
        if (el instanceof HTMLElement) el.focus();
      });
      return;
    }
    (Object.keys(files) as FileKey[]).forEach((k) => {
      if (files[k]) fd.append(k, files[k] as File);
    });
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", body: fd });
      if (!res.ok) throw new Error();
      setStatus("success");
      formRef.current?.reset();
      setFiles({ vinPicture: null, damagedArea1: null, damagedArea2: null });
      setErrors({});
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Free estimate"
        title="Tell us what happened"
        intro="Send a few photos and your vehicle details, and we'll get back to you with next steps, usually the same business day. Prefer to talk? Call or text us anytime during business hours."
      />

      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_360px]">
          <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-white p-6 md:p-10">
            {status === "success" && (
              <div role="status" className="mb-8 flex gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <p>Thanks! We received your request and will contact you shortly.</p>
              </div>
            )}
            {status === "error" && (
              <div role="alert" className="mb-8 flex gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-900">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <p>
                  Something went wrong sending your request. Please call or text us at{" "}
                  <a href={site.phoneHref} className="font-semibold underline">
                    {site.phone}
                  </a>
                  .
                </p>
              </div>
            )}

            <fieldset>
              <legend className="font-display text-xl font-bold">Your information</legend>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field id="first-name" label="First name" autoComplete="given-name" error={errors["first-name"]} />
                <Field id="last-name" label="Last name" autoComplete="family-name" error={errors["last-name"]} />
                <Field id="email" label="Email" type="email" autoComplete="email" error={errors.email} />
                <Field id="phone" label="Phone" type="tel" autoComplete="tel" error={errors.phone} />
              </div>
            </fieldset>

            <fieldset className="mt-10 border-t border-line pt-8">
              <legend className="font-display text-xl font-bold">Your vehicle</legend>
              <div className="mt-5 grid gap-5 sm:grid-cols-3">
                <Field id="vehicle-year" label="Year" inputMode="numeric" placeholder="2021" error={errors["vehicle-year"]} />
                <Field id="vehicle-make" label="Make" placeholder="Toyota" error={errors["vehicle-make"]} />
                <Field id="vehicle-model" label="Model" placeholder="Camry" error={errors["vehicle-model"]} />
                <Field
                  id="vin"
                  label="VIN"
                  optional
                  maxLength={17}
                  placeholder="17 characters"
                  className="sm:col-span-2"
                  style={{ textTransform: "uppercase" }}
                  error={errors.vin}
                />
                <Field id="insurance" label="Insurance company" optional placeholder="e.g. State Farm" />
              </div>
            </fieldset>

            <fieldset className="mt-10 border-t border-line pt-8">
              <legend className="font-display text-xl font-bold">Photos</legend>
              <p className="mt-1 text-sm text-muted">Optional, but photos help us give you a faster, more accurate estimate.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {uploads.map((u) => {
                  const file = files[u.id];
                  return (
                    <div key={u.id}>
                      {file ? (
                        <div className="flex h-28 flex-col justify-between rounded-lg border border-brand/40 bg-brand-light p-3">
                          <p className="truncate text-sm font-medium text-ink">{file.name}</p>
                          <button
                            type="button"
                            onClick={() => setFiles((f) => ({ ...f, [u.id]: null }))}
                            className="flex items-center gap-1 self-start text-sm font-semibold text-brand"
                            aria-label={`Remove ${u.label}`}
                          >
                            <X className="h-4 w-4" /> Remove
                          </button>
                        </div>
                      ) : (
                        <label className="flex h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-line text-center transition-colors hover:border-brand hover:bg-brand-light/50">
                          <Upload className="h-5 w-5 text-brand" />
                          <span className="text-sm font-medium text-ink">{u.label}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) setFiles((prev) => ({ ...prev, [u.id]: f }));
                            }}
                          />
                        </label>
                      )}
                    </div>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="mt-10 border-t border-line pt-8">
              <legend className="font-display text-xl font-bold">How can we help?</legend>
              <div className="mt-5 grid gap-5">
                <div>
                  <label htmlFor="subject" className="mb-1.5 block text-sm font-semibold text-ink">
                    Reason
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    defaultValue="estimate"
                    className="h-12 w-full rounded-lg border border-line bg-white px-4 text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
                  >
                    <option value="estimate">Free estimate request</option>
                    <option value="insurance">Insurance claim question</option>
                    <option value="status">Repair status update</option>
                    <option value="general">General question</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-ink">
                    Describe the damage <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="e.g. Rear-ended at a stop light, rear bumper and trunk are pushed in."
                    className="w-full rounded-lg border border-line bg-white px-4 py-3 text-ink outline-none placeholder:text-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/15"
                  />
                </div>
              </div>
            </fieldset>

            <button
              type="submit"
              disabled={submitting}
              className="mt-10 flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-4 text-lg font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> Sending…
                </>
              ) : (
                "Send My Estimate Request"
              )}
            </button>
            <p className="mt-3 text-center text-sm text-muted">We never share your information.</p>
          </form>

          <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-2xl bg-navy p-7 text-white">
              <h2 className="text-xl font-bold">Rather talk to someone?</h2>
              <p className="mt-2 text-sm text-white/70">Call or text and a real person at the shop will help you.</p>
              <a
                href={site.phoneHref}
                className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-white py-3.5 font-semibold text-navy hover:bg-brand-light"
              >
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
              <a
                href={site.smsHref}
                className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-white/30 py-3.5 font-semibold text-white hover:bg-white/10"
              >
                <MessageSquare className="h-4 w-4" /> Send a text
              </a>
            </div>
            <div className="rounded-2xl border border-line bg-white p-7">
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-brand">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span>
                  <span className="block font-semibold">{site.street}</span>
                  <span className="text-muted">
                    {site.city}, {site.region} {site.zip}
                  </span>
                </span>
              </a>
              <div className="mt-6 flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <dl className="w-full space-y-2 text-sm">
                  {site.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-3">
                      <dt className="text-muted">{h.days}</dt>
                      <dd className="font-semibold">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
