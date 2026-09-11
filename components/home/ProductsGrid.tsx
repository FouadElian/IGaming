import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SplitHeading, HeadingNumber } from "@/components/ui/SectionHeading";
import { CoverImage } from "@/components/ui/CoverImage";
import { PlusMark } from "@/components/ui/PlusMark";
import { objectSrc } from "@/lib/media";
import { productHref, products } from "@/lib/navigation";

/**
 * SOFTSWISS's product card: title top-left, award pill top-right, a rendered
 * object filling the body, and the `+` affordance bottom-left. The blurb sits
 * directly under the title, left-aligned — SOFTSWISS right-aligns theirs, but
 * at this measure ragged-right reads as an accident rather than a decision.
 */
const blurbs: Record<string, string> = {
  "online-casino":
    "Powers 300+ highly concurrent global brands, lifting ARPU by 32% through gamification.",
  sportsbook:
    "Delivers an average 71.64% annual GGR growth across high-scale iGaming operators.",
  "game-aggregator":
    "Unlocks 40,000+ casino games via a single API integration and drives 169% avg GGR growth.",
  "crypto-casino":
    "Settles in 40+ tokens with automated treasury, hedging and on-chain reporting.",
  "affiliate-system":
    "Connects with an affiliate network of 400k+ accounts — no upfront fees required.",
};

const awards: Record<string, string> = {
  "online-casino": "12+ awards",
  sportsbook: "8+ awards",
  "game-aggregator": "15+ awards",
  "crypto-casino": "6+ awards",
  "affiliate-system": "10+ awards",
};

const featured = [
  "online-casino",
  "sportsbook",
  "game-aggregator",
  "crypto-casino",
];

export function ProductsGrid() {
  const cards = featured
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is (typeof products)[number] => Boolean(p));
  const partner = products.find((p) => p.slug === "affiliate-system");

  return (
    <Section>
      <Container>
        <Reveal>
          <SplitHeading
            title="Our products"
            body="BRRR provides multi-vertical products tailored for high-load operations that can operate independently or as modular ecosystems."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-2">
          {cards.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05} className="h-full">
              <ProductCard
                href={productHref(p.slug)}
                title={p.label}
                seed={p.slug}
                award={awards[p.slug]}
                blurb={blurbs[p.slug]}
              />
            </Reveal>
          ))}
        </div>

        {partner ? (
          <div className="mt-20">
            <Reveal>
              <h3 className="wide-xl">
                <HeadingNumber>+1</HeadingNumber> Partner product
              </h3>
            </Reveal>
            <Reveal delay={0.05}>
              <Link
                href={productHref(partner.slug)}
                className="rounded-card group mt-8 grid grid-cols-1 items-center gap-8 border border-rule bg-ink-soft p-7 transition-colors duration-200 hover:border-accent sm:grid-cols-[9rem_1fr_auto] sm:gap-10"
              >
                <div className="relative h-36 w-36 shrink-0 overflow-hidden">
                  <CoverImage src={objectSrc(partner.slug)} sizes="9rem" />
                </div>
                <div>
                  <p className="label-caps rounded-card inline-block border border-rule px-3 py-1.5 text-[0.625rem] text-muted">
                    {awards[partner.slug]}
                  </p>
                  <h4 className="wide-lg mt-4">{partner.label}</h4>
                  <p className="mt-3 max-w-[56ch] text-[0.9375rem] leading-relaxed text-muted">
                    {blurbs[partner.slug]}
                  </p>
                </div>
                <PlusMark className="text-muted group-hover:text-accent sm:self-end" />
              </Link>
            </Reveal>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}

function ProductCard({
  href,
  title,
  seed,
  award,
  blurb,
}: {
  href: string;
  title: string;
  seed: string;
  award?: string;
  blurb?: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-card group flex h-full flex-col overflow-hidden border border-rule bg-ink-soft p-7 transition-colors duration-200 hover:border-accent"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="wide-lg">{title}</h3>
          {blurb ? (
            <p className="mt-4 max-w-[38ch] text-[0.9375rem] leading-relaxed text-muted">
              {blurb}
            </p>
          ) : null}
        </div>
        {award ? (
          <span className="label-caps rounded-card shrink-0 border border-rule px-3 py-1.5 text-[0.625rem] text-muted">
            {award}
          </span>
        ) : null}
      </div>

      {/* The object owns the body of the card rather than floating in it. */}
      <div className="pointer-events-none relative mt-6 aspect-[4/3] w-full overflow-hidden">
        <CoverImage
          src={objectSrc(seed)}
          sizes="(min-width: 1024px) 40vw, 100vw"
        />
      </div>

      <PlusMark className="mt-6 text-muted group-hover:text-accent" />
    </Link>
  );
}
