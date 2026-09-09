import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section, PlusMark } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { AwardBadge } from "@/components/ui/AwardBadge";
import { ProductGlyph, type GlyphShape } from "@/components/ui/ProductGlyph";
import { productHref, products } from "@/lib/navigation";

type ProductArt = {
  shape: GlyphShape;
  blurb: string;
  bullets: string[];
};

// Blurb is the resting state; bullets replace it on hover — the two-state card
// the source shows (see DESIGN.md → Components → Card (dark)).
const art: Record<string, ProductArt> = {
  "online-casino": {
    shape: "disc",
    blurb:
      "Powers 300+ highly concurrent global brands, lifting ARPU by 32% through gamification.",
    bullets: [
      "300+ concurrent global brands",
      "Bonus engine, missions, tournaments",
      "Gamification: +32% ARPU",
    ],
  },
  sportsbook: {
    shape: "sphere",
    blurb:
      "Delivers pre-match and in-play odds across 60+ sports with trader tooling and risk controls.",
    bullets: [
      "60+ sports, pre-match and in-play",
      "Trader console and risk engine",
      "Average 71% annual GGR growth",
    ],
  },
  "crypto-casino": {
    shape: "coin",
    blurb:
      "Settles native crypto wallets and on-chain payouts across 40+ tokens, provably fair.",
    bullets: [
      "40+ tokens, native wallets",
      "On-chain payouts and settlement",
      "Provably-fair game integrations",
    ],
  },
  "affiliate-system": {
    shape: "orb",
    blurb:
      "Connects an affiliate network of 400k+ accounts — no upfront fees required.",
    bullets: [
      "400k+ affiliate accounts",
      "Tracking, payouts, partner reporting",
      "White-labelled under your brand",
    ],
  },
  "agent-system": {
    shape: "cube",
    blurb:
      "Runs multi-tier agent hierarchies, balances and commissions for retail-first markets.",
    bullets: [
      "Unlimited agent tiers",
      "Balances, credit lines, commissions",
      "Built for retail and emerging markets",
    ],
  },
  "game-aggregator": {
    shape: "prism",
    blurb:
      "Unlocks 12,000+ casino games via a single API integration and drives 169% avg GGR growth.",
    bullets: [
      "300+ game providers",
      "RNG, live dealer, casual games, and more",
      "Tournament tool: +22% of daily bets",
    ],
  },
  "telegram-casino": {
    shape: "cube",
    blurb:
      "Launches a fully featured casino inside Telegram in days, sharing one wallet and one identity.",
    bullets: [
      "Live in days, not quarters",
      "One wallet across web and Telegram",
      "Native mini-app payments",
    ],
  },
  "sweepstakes-casino": {
    shape: "coin",
    blurb:
      "Operates a compliant dual-currency sweepstakes model, US-ready from day one.",
    bullets: [
      "Dual-currency sweepstakes mechanics",
      "US-ready compliance workflows",
      "Prize redemption and tax reporting",
    ],
  },
};

export function ProductsGrid() {
  return (
    <Section tone="dark">
      <Container>
        <SectionHeading
          title="Our Products"
          description="Multi-vertical products tailored for high-load operations that can run independently or as one modular ecosystem."
        />

        <RevealStagger
          as="ul"
          stagger={0.05}
          className="mt-14 grid gap-5 sm:grid-cols-2"
        >
          {products.map((p) => (
            <RevealItem as="li" key={p.slug}>
              <ProductCard
                slug={p.slug}
                label={p.label}
                {...art[p.slug]}
              />
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </Section>
  );
}

function ProductCard({
  slug,
  label,
  shape,
  blurb,
  bullets,
}: ProductArt & { slug: string; label: string }) {
  return (
    <Link
      href={productHref(slug)}
      className="group relative flex h-full min-h-[27rem] flex-col overflow-hidden rounded-card border border-border bg-surface p-7 transition-colors duration-500 hover:border-transparent"
    >
      {/* Lit fill — the state the source shows on the hovered card. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-card-lit opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-14 mx-auto aspect-square w-[62%] max-w-[17rem] transition-transform duration-700 group-hover:scale-105"
      >
        <ProductGlyph shape={shape} uid={slug} />
      </span>

      <div className="relative flex items-start justify-between gap-4">
        <h3 className="display-md max-w-[11ch] text-foreground">{label}</h3>
        <AwardBadge className="shrink-0 text-foreground/45 transition-colors duration-500 group-hover:text-white/70" />
      </div>

      {/* Resting state: `+` bottom-left, description bottom-right. */}
      <div className="relative mt-auto flex items-end justify-between gap-6 pt-12 transition-opacity duration-300 group-hover:pointer-events-none group-hover:opacity-0">
        <PlusMark />
        <p className="max-w-[19rem] text-right text-sm leading-relaxed text-muted">
          {blurb}
        </p>
      </div>

      {/* Hover state: bullets bottom-left, Learn More bottom-right. */}
      <div className="pointer-events-none absolute inset-x-7 bottom-7 flex items-end justify-between gap-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <ul className="space-y-1.5 text-sm leading-relaxed text-white/90">
          {bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span aria-hidden className="text-white/50">
                &bull;
              </span>
              {b}
            </li>
          ))}
        </ul>
        <span className="shrink-0 rounded-card bg-white px-5 py-2.5 text-[0.8125rem] font-medium text-black">
          Learn More
        </span>
      </div>
    </Link>
  );
}
