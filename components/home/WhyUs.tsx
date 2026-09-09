import {
  Gauge,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

const items = [
  {
    icon: Sparkles,
    title: "Dedicated Expertise",
    body: "An expert team delivering responsible iGaming technology, industry innovation and thought leadership for nearly two decades.",
  },
  {
    icon: ShieldCheck,
    title: "Regulatory Integrity",
    body: "Compliance with Tier-1 regulatory requirements, certified RNG fairness, and ISO 27001 information security.",
  },
  {
    icon: Gauge,
    title: "Uninterrupted Growth",
    body: "Scalable architecture handling 10x traffic spikes and zero-downtime migration from any platform.",
  },
  {
    icon: Layers,
    title: "Expert-Led Service",
    body: "Fast time-to-market with a managed implementation and ongoing support for a lower operational burden.",
  },
];

export function WhyUs() {
  return (
    <Section tone="light">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative">
            <h2 className="display-lg text-balance text-foreground">
              Why Choose Us?
            </h2>
            <div className="mt-8">
              <MagneticButton href="/company/about-us">About Us</MagneticButton>
            </div>
            <div
              aria-hidden
              className="pointer-events-none mt-12 hidden h-72 rounded-card bg-brand-sweep opacity-80 lg:block"
            />
          </Reveal>

          <RevealStagger as="ul" stagger={0.07} className="space-y-11">
            {items.map(({ icon: Icon, title, body }) => (
              <RevealItem as="li" key={title}>
                <Icon className="size-6 text-accent" strokeWidth={1.25} />
                <h3 className="display-md mt-5 text-foreground">{title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  {body}
                </p>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </Container>
    </Section>
  );
}
