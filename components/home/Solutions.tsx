import Link from "next/link";
import { ArrowRight, Cpu, Rocket, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealItem, RevealStagger } from "@/components/ui/Reveal";

const featured = [
  {
    href: "/solutions/turnkey",
    label: "Turnkey",
    title: "Launch a fully licensed brand in 8 weeks",
    body: "Casino, sportsbook, payments, KYC, support and a managed service team — operating under your brand.",
    icon: Rocket,
    accent: "from-accent/30 to-accent-deep/10",
  },
  {
    href: "/solutions/casino-api",
    label: "Casino API",
    title: "Plug 12,000+ games into your platform",
    body: "Single REST/WebSocket integration, one wallet, one settlement layer, one certification track.",
    icon: Cpu,
    accent: "from-accent-2/25 to-accent-2/5",
  },
  {
    href: "/solutions/aml-kyc",
    label: "AML &amp; KYC",
    title: "Compliance that doesn&rsquo;t slow conversion",
    body: "Risk-based onboarding, sanctions and PEP screening, ongoing monitoring built into the player journey.",
    icon: ShieldCheck,
    accent: "from-accent/25 to-accent-2/15",
  },
] as const;

export function Solutions() {
  return (
    <section className="relative border-b border-border/60 py-24 sm:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Solutions"
            title="Outcomes, not just software"
            description="Three of the most common engagements — wired to your business goals from week one."
            className="max-w-2xl"
          />
          <Link
            href="/solutions/turnkey"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
          >
            See all solutions
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <RevealStagger
          as="ul"
          stagger={0.08}
          className="mt-14 grid gap-5 lg:grid-cols-3"
        >
          {featured.map(({ href, label, title, body, icon: Icon, accent }) => (
            <RevealItem as="li" key={href}>
              <Link
                href={href}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface/55 p-8 transition-all duration-500 hover:border-accent/50"
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-60 ${accent}`}
                />
                <div
                  className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full opacity-50 blur-3xl transition-opacity group-hover:opacity-90"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(168,92,247,0.45), transparent 60%)",
                  }}
                />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-strong">
                    <span className="inline-flex size-9 items-center justify-center rounded-full border border-border-strong bg-background/70 text-accent">
                      <Icon className="size-4" />
                    </span>
                    {label}
                  </div>
                  <h3 className="mt-8 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
                    {title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-strong">
                    {body}
                  </p>
                  <div className="mt-auto flex items-center gap-2 pt-10 text-sm font-medium text-foreground">
                    <span className="opacity-80 transition-opacity group-hover:opacity-100">
                      Learn more
                    </span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
