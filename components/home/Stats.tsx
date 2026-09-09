import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";

const stats = [
  { value: 17, suffix: "+", label: "Years of technology leadership", decimals: 0 },
  { value: 240, suffix: "+", label: "Operator brands on the platform", decimals: 0 },
  { value: 12, suffix: "k+", label: "Certified games in the library", decimals: 0 },
  { value: 99.99, suffix: "%", label: "Platform uptime across 38 markets", decimals: 2 },
];

export function Stats() {
  return (
    <Section tone="dark" pad="tight">
      <Container>
        <RevealStagger
          as="ul"
          stagger={0.06}
          className="grid gap-y-12 gap-x-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <RevealItem as="li" key={s.label}>
              <p className="display-stat">
                <StatCounter
                  value={s.value}
                  suffix={s.suffix}
                  decimals={s.decimals}
                />
              </p>
              <p className="mt-4 max-w-[13rem] text-[0.9375rem] leading-snug text-foreground">
                {s.label}
              </p>
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </Section>
  );
}
