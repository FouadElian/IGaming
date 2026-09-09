import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BrandSweep } from "@/components/ui/BrandSweep";

export function CtaSection() {
  return (
    <Section tone="light" pad="none" className="isolate overflow-hidden">
      <BrandSweep variant="panel" />

      <Container className="relative py-24 sm:py-32">
        <Reveal className="max-w-xl">
          <h2 className="display-lg text-balance text-foreground">
            Get in Touch
          </h2>
          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted">
            Let&rsquo;s advance your iGaming business together. Reach out to
            shape a compliance-first technology strategy.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton href="/contact">Contact Us</MagneticButton>
            <MagneticButton href="/demo" variant="outline">
              Request a Demo
            </MagneticButton>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
