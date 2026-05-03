import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HexField } from "@/components/ui/HexField";

const awards = ["EGR B2B 2025", "SBC Awards", "SiGMA Europe", "ICE London"];

export function CtaSection() {
  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 70% at 50% 50%, rgba(168,92,247,0.28), transparent 70%)",
        }}
      />
      <HexField className="opacity-50" density="low" />
      <div className="absolute inset-0 bg-noise opacity-[0.05]" />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Talk to our team
          </p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Build the platform your roadmap deserves
          </h2>
          <p className="mt-6 text-pretty text-lg text-muted-strong">
            A 30-minute scoping call is enough to walk away with a launch
            timeline, integration map, and pricing for your jurisdictions.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href="/demo">
              Request a demo
              <ArrowRight className="size-4" />
            </MagneticButton>
            <MagneticButton href="/contact" variant="outline">
              Talk to sales
            </MagneticButton>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-20">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            Recognized by
          </p>
          <ul className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-x-10 gap-y-4 text-base font-semibold tracking-tight text-foreground/80">
            {awards.map((a) => (
              <li
                key={a}
                className="rounded-full border border-border bg-surface/40 px-5 py-2"
              >
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
