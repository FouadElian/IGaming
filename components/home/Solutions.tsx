import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section, PlusMark } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealItem, RevealStagger } from "@/components/ui/Reveal";

const options = [
  {
    href: "/solutions/turnkey",
    title: "Turnkey Casino",
    body: "Launches a fully licensed brand in 8 weeks — games, payments, KYC and a managed service team under your brand.",
  },
  {
    href: "/solutions/casino-api",
    title: "Casino Integration",
    body: "Plugs 12,000+ games into your existing platform through one REST/WebSocket integration and one settlement layer.",
  },
  {
    href: "/solutions/turnkey",
    title: "Turnkey Sportsbook",
    body: "Ships odds, risk management and trader tools across 60+ sports on a platform you do not have to operate.",
  },
  {
    href: "/solutions/aml-kyc",
    title: "Crypto Casino",
    body: "Runs native crypto wallets and on-chain payouts with risk-based onboarding built into the player journey.",
  },
] as const;

export function Solutions() {
  return (
    <Section tone="light">
      <Container>
        <SectionHeading
          title="Deployment Options"
          description="Choose between a turnkey solution or integration. Our solution packages include games, payments, and technical support, all built to work around your existing licence."
        />

        <RevealStagger
          as="ul"
          stagger={0.06}
          className="mt-14 grid gap-5 sm:grid-cols-2"
        >
          {options.map(({ href, title, body }) => (
            <RevealItem as="li" key={title}>
              <Link
                href={href}
                className="group relative flex h-full min-h-[13rem] overflow-hidden rounded-card bg-surface transition-colors hover:bg-surface-2"
              >
                {/* Stand-in for the product render, bled to the card's left edge. */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-[34%] overflow-hidden"
                >
                  <span className="absolute -inset-[15%] bg-brand-sweep transition-transform duration-500 group-hover:scale-105" />
                </span>
                <div className="relative ml-[38%] w-full py-7 pr-7">
                  <h3 className="display-md text-foreground">{title}</h3>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                    {body}
                  </p>
                </div>
                <PlusMark className="absolute bottom-6 left-[38%]" />
              </Link>
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </Section>
  );
}
