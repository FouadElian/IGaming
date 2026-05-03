import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Aurora } from "@/components/ui/Aurora";
import { Container } from "@/components/ui/Container";
import { HexField } from "@/components/ui/HexField";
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
  "Production-grade architecture, certified across regulated markets",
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
      <section className="relative isolate overflow-hidden border-b border-border/60">
        <Aurora variant="violet" />
        <HexField className="opacity-40" density="low" />

        <Container className="relative pb-20 pt-24 sm:pb-28 sm:pt-32 lg:pt-36">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-foreground/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-strong backdrop-blur">
              <span className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--accent-glow)]" />
              {eyebrow}
            </p>
            <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.75rem]">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-strong">
              {description ??
                "Detailed documentation, walk-throughs and integration specs are on the way. In the meantime, here is what this module covers and how it fits into the broader platform."}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <MagneticButton href="/demo">
                Request a demo
                <ArrowRight className="size-4" />
              </MagneticButton>
              <MagneticButton href="/contact" variant="outline">
                Talk to sales
              </MagneticButton>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-border/60 py-20 sm:py-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <SectionHeading
              eyebrow="What you get"
              title="A complete, operator-ready module"
              description="Each capability below is shipped, certified and supported — not on a roadmap."
            />

            <RevealStagger as="ul" className="space-y-4">
              {highlights.map((h) => (
                <RevealItem
                  as="li"
                  key={h}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-surface/40 p-5"
                >
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                  <p className="text-base text-foreground/90">{h}</p>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </Container>
      </section>

      <section className="border-b border-border/60 bg-background-soft/50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="How it fits"
            title="Built to plug into the rest of the platform"
            description="One identity, one wallet, one analytics layer — everything you launch shares the same foundation."
          />
          <RevealStagger
            as="ul"
            className="mt-12 grid gap-4 sm:grid-cols-3"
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
                className="rounded-2xl border border-border bg-surface/40 p-6"
              >
                <h3 className="text-lg font-semibold text-foreground">
                  {c.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {c.body}
                </p>
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-20 sm:py-28">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 70% at 50% 50%, rgba(168,92,247,0.22), transparent 70%)",
          }}
        />
        <HexField className="opacity-50" density="low" />
        <Container className="relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Want to see it in action?
            </h2>
            <p className="mt-4 text-base text-muted-strong">
              Book a live walkthrough with our solutions team. No obligation,
              tailored to your jurisdictions and roadmap.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <MagneticButton href="/demo">
                Request a demo
                <ArrowRight className="size-4" />
              </MagneticButton>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-foreground/85 transition-colors hover:text-foreground"
              >
                Back to overview
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
