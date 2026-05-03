import {
  Boxes,
  Gauge,
  Globe2,
  Layers,
  LineChart,
  Lock,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealItem, RevealStagger } from "@/components/ui/Reveal";

const items = [
  {
    icon: Layers,
    title: "Modular by design",
    body: "Pick the modules you need, swap providers without re-platforming, and keep upgrade paths clear.",
  },
  {
    icon: Globe2,
    title: "Multi-jurisdiction",
    body: "Pre-configured compliance flows and content gating for every regulated market you operate in.",
  },
  {
    icon: Gauge,
    title: "Sub-100ms latency",
    body: "Edge-deployed runtime with live failover keeps tables, odds, and payments responsive at peak.",
  },
  {
    icon: Workflow,
    title: "Operator-grade workflows",
    body: "Bulk player ops, segmentation, bonus engines, and CRM journeys built for daily operations.",
  },
  {
    icon: Lock,
    title: "Defense-in-depth security",
    body: "Hardened auth, anti-fraud, AML and risk controls audited against ISO 27001 and SOC 2 baselines.",
  },
  {
    icon: LineChart,
    title: "Revenue intelligence",
    body: "Cohort GGR, retention, LTV and channel ROI surfaced where your team already works.",
  },
  {
    icon: Boxes,
    title: "12,000+ integrated games",
    body: "A pre-certified game library, payment rails, KYC providers and odds feeds, ready on day one.",
  },
  {
    icon: Sparkles,
    title: "Player-first engagement",
    body: "Gamification, missions, tournaments and personalized offers wired into one player profile.",
  },
];

export function WhyUs() {
  return (
    <section className="relative border-b border-border/60 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why operators pick us"
          title="A platform that earns its place in your stack"
          description="Eight reasons teams replace incumbent providers with us — across product, performance, and operations."
        />

        <RevealStagger
          as="ul"
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map(({ icon: Icon, title, body }) => (
            <RevealItem
              as="li"
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface/40 p-6 transition-colors hover:border-accent/40"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(120% 80% at 0% 0%, rgba(168,92,247,0.18), transparent 60%)",
                }}
              />
              <div className="relative">
                <div className="inline-flex size-11 items-center justify-center rounded-xl border border-border-strong bg-background/80 text-accent shadow-inner shadow-accent/10">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
