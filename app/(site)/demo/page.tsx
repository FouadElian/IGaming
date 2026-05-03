import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Aurora } from "@/components/ui/Aurora";
import { Container } from "@/components/ui/Container";
import { HexField } from "@/components/ui/HexField";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Request a demo",
  description:
    "Book a tailored walkthrough of the platform with our solutions team.",
};

const perks = [
  "30-minute walkthrough tailored to your jurisdictions",
  "Live look at the operator console and player UX",
  "Integration map and indicative pricing in writing",
  "Follow-up with a dedicated solutions engineer",
];

export default function DemoPage() {
  return (
    <section className="relative isolate overflow-hidden">
      <Aurora />
      <HexField className="opacity-40" density="low" />
      <Container className="relative grid gap-14 py-24 sm:py-32 lg:grid-cols-[1.05fr_1fr] lg:items-start">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Demo
          </p>
          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            See the platform end-to-end
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg text-muted-strong">
            Tell us about your operation. We&rsquo;ll come prepared with the
            scenarios, integrations and economics that match your roadmap.
          </p>
          <ul className="mt-10 space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-start gap-3 text-foreground/90">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <DemoForm />
        </Reveal>
      </Container>
    </section>
  );
}

function DemoForm() {
  return (
    <form className="relative overflow-hidden rounded-3xl border border-border bg-surface/60 p-7 shadow-[0_50px_120px_-40px_rgba(168,92,247,0.45)] sm:p-9">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(168,92,247,0.6), transparent)",
        }}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" placeholder="Alex Morales" />
        <Field
          label="Work email"
          name="email"
          type="email"
          placeholder="alex@brand.com"
        />
        <Field label="Company" name="company" placeholder="Aurora Bet" />
        <Field label="Country" name="country" placeholder="Malta" />
        <Field
          label="Role"
          name="role"
          placeholder="Head of Product"
          className="sm:col-span-2"
        />
        <div className="sm:col-span-2">
          <label
            className="mb-2 block text-xs font-semibold uppercase tracking-widest text-muted"
            htmlFor="message"
          >
            What are you exploring?
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Markets, products, target launch date..."
            className="w-full rounded-xl border border-border-strong bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-accent/60 focus:ring-2 focus:ring-accent/30"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_60px_-15px_var(--accent-glow)] transition-colors hover:bg-accent-hover sm:w-auto"
      >
        Book my demo
      </button>
      <p className="mt-4 text-xs text-muted">
        We respond within one business day. By submitting you agree to our
        privacy policy.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        className="mb-2 block text-xs font-semibold uppercase tracking-widest text-muted"
        htmlFor={name}
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border-strong bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-accent/60 focus:ring-2 focus:ring-accent/30"
      />
    </div>
  );
}
