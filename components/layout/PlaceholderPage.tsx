import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { BrandSweep } from "@/components/ui/BrandSweep";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type PlaceholderPageProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  highlights?: string[];
};

const defaultHighlights = [
  "Production-grade architecture, certified across 38 regulated markets",
  "Composable APIs and SDKs with first-class developer experience",
  "Operator console for daily ops, segmentation, and reporting",
  "24/7 managed support and a dedicated technical account manager",
];

export function PlaceholderPage({
  title,
  eyebrow = "Overview",
  description,
  highlights = defaultHighlights,
}: PlaceholderPageProps) {
  return (
    <div className="relative">
      <section
        data-tone="dark"
        className="relative isolate overflow-hidden bg-background text-foreground"
      >
        <BrandSweep />
        <Container className="relative pb-20 pt-28 sm:pb-24 sm:pt-36">
          <Reveal className="max-w-2xl">
            <p className="mb-5 flex items-center gap-2.5 text-sm text-muted">
              <span className="inline-block h-px w-6 bg-accent" />
              {eyebrow}
            </p>
            <h1 className="display-lg text-balance text-foreground">{title}</h1>
            <p className="mt-7 max-w-md text-pretty text-base leading-relaxed text-muted">
              {description ??
                "Detailed documentation, walk-throughs and integration specs are on the way. In the meantime, here is what this module covers and how it fits into the broader platform."}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <MagneticButton href="/demo">Request a Demo</MagneticButton>
              <MagneticButton href="/contact" variant="outline">
                Contact Us
              </MagneticButton>
            </div>
          </Reveal>
        </Container>
      </section>

      <Section tone="light">
        <Container>
          <SectionHeading
            title="What You Get"
            description="Each capability below is shipped, certified and supported — not on a roadmap."
          />
          <RevealStagger as="ul" className="mt-14 grid gap-5 sm:grid-cols-2">
            {highlights.map((h) => (
              <RevealItem
                as="li"
                key={h}
                className="flex items-start gap-4 rounded-card bg-surface p-6"
              >
                <Check className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.5} />
                <p className="text-[0.9375rem] leading-relaxed text-foreground">
                  {h}
                </p>
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SectionHeading
            title="How It Fits"
            description="One identity, one wallet, one analytics layer — everything you launch shares the same foundation."
          />
          <RevealStagger
            as="ul"
            className="mt-14 grid gap-5 sm:grid-cols-3"
            stagger={0.06}
          >
            {[
              {
                heading: "Single player profile",
                body: "Cross-product KYC, balances and segmentation managed from one record.",
              },
              {
                heading: "Unified reporting",
                body: "Cohorts, GGR, NGR and channel attribution available across modules.",
              },
              {
                heading: "Composable APIs",
                body: "REST, WebSocket and webhook surfaces — the same shape across products.",
              },
            ].map((c) => (
              <RevealItem
                as="li"
                key={c.heading}
                className="rounded-card border border-border bg-surface p-7"
              >
                <h3 className="display-md text-foreground">{c.heading}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {c.body}
                </p>
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </Section>

      <Section tone="light" pad="none" className="isolate overflow-hidden">
        <BrandSweep variant="panel" />
        <Container className="relative py-20 sm:py-28">
          <Reveal className="max-w-xl">
            <h2 className="display-lg text-balance text-foreground">
              Want to see it in action?
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              Book a live walkthrough with our solutions team, tailored to your
              jurisdictions and roadmap.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <MagneticButton href="/demo">
                Request a Demo
                <ArrowRight className="size-4" />
              </MagneticButton>
            </div>
          </Reveal>
        </Container>
      </Section>
    </div>
  );
}
