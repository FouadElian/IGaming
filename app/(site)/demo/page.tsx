import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { BrandSweep } from "@/components/ui/BrandSweep";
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
    <Section tone="dark" pad="none" className="isolate overflow-hidden">
      <BrandSweep />
      <Container className="relative grid gap-14 py-24 sm:py-32 lg:grid-cols-[1fr_1fr] lg:items-start">
        <Reveal>
          <p className="mb-5 flex items-center gap-2.5 text-sm text-muted">
            <span className="inline-block h-px w-6 bg-accent" />
            Demo
          </p>
          <h1 className="display-lg text-balance text-foreground">
            See the platform end-to-end
          </h1>
          <p className="mt-7 max-w-md text-pretty text-base leading-relaxed text-muted">
            Tell us about your operation. We&rsquo;ll come prepared with the
            scenarios, integrations and economics that match your roadmap.
          </p>
          <ul className="mt-10 space-y-4">
            {perks.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 text-[0.9375rem] text-foreground"
              >
                <Check className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.5} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <DemoForm />
        </Reveal>
      </Container>
    </Section>
  );
}

function DemoForm() {
  return (
    <form className="rounded-card border border-border bg-black/70 p-7 backdrop-blur-sm sm:p-9">
      <div className="grid gap-7 sm:grid-cols-2">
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
          <label className="mb-2 block text-[0.8125rem] text-muted" htmlFor="message">
            What are you exploring?
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            placeholder="Markets, products, target launch date..."
            className="w-full border-0 border-b border-border-strong bg-transparent px-0 py-2.5 text-[0.9375rem] text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-9 inline-flex w-full items-center justify-center rounded-card bg-accent px-5 py-3 text-[0.8125rem] font-medium text-white transition-colors hover:bg-accent-hover sm:w-auto"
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

// Inputs are a bare bottom-rule with no box — see DESIGN.md spacing/layout.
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
      <label className="mb-2 block text-[0.8125rem] text-muted" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full border-0 border-b border-border-strong bg-transparent px-0 py-2.5 text-[0.9375rem] text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent"
      />
    </div>
  );
}
