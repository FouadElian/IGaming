import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { productHref, products } from "@/lib/navigation";

const blurbs: Record<string, string> = {
  "online-casino":
    "Turnkey casino platform with thousands of certified slots, live, and table games out of the box.",
  sportsbook:
    "Pre-match and in-play odds, risk management, and trader tools across 60+ sports.",
  "crypto-casino":
    "Native crypto wallets, on-chain payouts, and provably-fair game integrations.",
  "affiliate-system":
    "End-to-end affiliate tracking, payouts, and partner reporting under your brand.",
  "agent-system":
    "Multi-tier agent hierarchies, balances, and commissions for retail and emerging markets.",
  "game-aggregator":
    "One contract, one integration — twelve thousand games, hundreds of studios.",
  "telegram-casino":
    "Spin up a fully featured casino inside Telegram in days, not quarters.",
  "sweepstakes-casino":
    "Compliant sweepstakes model with dual-currency mechanics and US-ready operations.",
};

export function ProductsGrid() {
  return (
    <section className="relative border-b border-border/60 bg-background-soft/60 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Products"
          title="Everything you ship to players, on one stack"
          description="Each product is independently deployable, sharing one player wallet, one identity, and one analytics layer."
        />

        <RevealStagger
          as="ul"
          stagger={0.05}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {products.map((p, i) => {
            const featured = i === 0;
            return (
              <RevealItem
                as="li"
                key={p.slug}
                className={featured ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <Link
                  href={productHref(p.slug)}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface/55 p-7 transition-all duration-500 hover:border-accent/50 hover:shadow-[0_30px_80px_-30px_rgba(168,92,247,0.55)]"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(80% 60% at 100% 0%, rgba(34,211,238,0.18), transparent 60%)",
                    }}
                  />
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                        0{i + 1}
                      </span>
                      <span className="inline-flex size-9 items-center justify-center rounded-full border border-border-strong bg-background/80 text-foreground transition-all group-hover:-rotate-12 group-hover:border-accent/60 group-hover:text-accent">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>
                    <h3
                      className={`mt-10 font-semibold tracking-tight text-foreground ${
                        featured
                          ? "text-3xl sm:text-4xl"
                          : "text-xl sm:text-2xl"
                      }`}
                    >
                      {p.label}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                      {blurbs[p.slug]}
                    </p>
                    <div className="mt-auto pt-10">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-accent opacity-90 transition-opacity group-hover:opacity-100">
                        Learn more
                        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </Container>
    </section>
  );
}
