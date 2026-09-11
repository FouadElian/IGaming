import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { CoverImage } from "@/components/ui/CoverImage";
import { WHY_CHOOSE_ART } from "@/lib/media";
import { Gauge, ScrollText, ShieldCheck, TrendingUp } from "lucide-react";

/**
 * SOFTSWISS's "Why Choose": a white band with the heading and one button over
 * an abstract gradient wash on the left, and a stack of four accent-iconed
 * rows on the right.
 */
const reasons = [
  {
    icon: ScrollText,
    title: "Regulatory integrity",
    body: "Compliance with Tier-1 regulatory requirements, certified RNG fairness and information security.",
  },
  {
    icon: TrendingUp,
    title: "Uninterrupted growth",
    body: "Scalable architecture handling 10x traffic spikes and zero-downtime migration from any platform.",
  },
  {
    icon: ShieldCheck,
    title: "Dedicated expertise",
    body: "An expert team delivering responsible iGaming technology, industry innovation and thought leadership.",
  },
  {
    icon: Gauge,
    title: "Expert-led service",
    body: "Fast time-to-market with a managed implementation and ongoing support for a lower operational burden.",
  },
] as const;

export function WhyChoose() {
  return (
    <Section tone="paper" className="overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <Reveal className="flex flex-col lg:col-span-5">
            <h2 className="wide-xl text-ink">Why choose BRRR?</h2>
            <ButtonLink href="/company/about-us" className="mt-10 self-start">
              About us
            </ButtonLink>

            {/* Stands in for the folded chrome artwork SOFTSWISS runs under
                this heading — an hourglass of two mirrored planes. */}
            <div className="rounded-card relative mt-12 min-h-72 w-full overflow-hidden">
              <CoverImage src={WHY_CHOOSE_ART} sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.05}>
                <div className="flex gap-5 border-b border-rule py-8 last:border-b-0">
                  <r.icon
                    aria-hidden
                    className="mt-1.5 size-6 shrink-0 text-accent-fg"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h3 className="wide-lg text-ink">{r.title}</h3>
                    <p className="mt-3 max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted">
                      {r.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
