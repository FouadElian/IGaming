import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/**
 * Hacksaw's white opener: condensed headline, a short dek, then three
 * centered stats split by hairlines.
 */
const stats = [
  { value: "+250", label: "Games" },
  { value: "+3,000", label: "Operator brands" },
  { value: "+35", label: "Regulated markets" },
] as const;

export function Stats() {
  return (
    <Section id="intro" tone="paper" className="scroll-mt-20">
      <Container>
        <Reveal>
          <h1 className="display-xl mx-auto max-w-[16ch] text-center text-ink">
            High-voltage games
          </h1>
          <p className="dek mx-auto mt-6 max-w-[46ch] text-center text-muted">
            We are a premium supplier of slots, scratchcards and instant-win
            games to licensed operators. Monthly releases, one remote gaming
            server, certified where you operate.
          </p>
        </Reveal>

        <Reveal>
          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 divide-y divide-[rgba(11,11,15,0.12)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map((s) => (
              <div key={s.label} className="px-6 py-8 text-center sm:py-0">
                <p
                  className="text-[clamp(2.5rem,4.5vw,3.75rem)] leading-none tracking-tight text-ink"
                  style={{ fontFamily: "var(--font-wide-face), sans-serif" }}
                >
                  {s.value}
                </p>
                <p className="label-caps mt-3 text-ink/55">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
