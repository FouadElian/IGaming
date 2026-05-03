import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";

const stats = [
  { value: 12, suffix: "k+", label: "Certified games", decimals: 0 },
  { value: 240, suffix: "+", label: "Operator brands", decimals: 0 },
  { value: 99.99, suffix: "%", label: "Platform uptime", decimals: 2 },
  { value: 38, suffix: "", label: "Regulated markets", decimals: 0 },
  { value: 84, suffix: "ms", label: "Median p95 latency", decimals: 0 },
  { value: 5, prefix: "$", suffix: "B+", label: "GGR processed", decimals: 0 },
];

export function Stats() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border/60">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 80% at 50% 0%, rgba(168,92,247,0.18), transparent 60%), radial-gradient(40% 60% at 80% 100%, rgba(34,211,238,0.12), transparent 60%)",
        }}
      />
      <div className="absolute inset-0 bg-grid opacity-40" />

      <Container className="relative py-24 sm:py-28">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            By the numbers
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Built and trusted at iGaming scale
          </h2>
        </Reveal>

        <ul className="mt-16 grid gap-y-12 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((s) => (
            <li key={s.label} className="text-center">
              <p className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-[4rem]">
                <StatCounter
                  value={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  decimals={s.decimals}
                />
              </p>
              <p className="mt-3 text-sm font-medium uppercase tracking-[0.18em] text-muted">
                {s.label}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
