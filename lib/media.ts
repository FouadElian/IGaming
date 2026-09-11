/**
 * Generated studio stills for product objects, news, seals and washes.
 * Original artwork only — no third-party marks.
 */

export const FALLBACK_OBJECT = "/images/products/company.png";

const productObjects: Record<string, string> = {
  "online-casino": "/images/products/online-casino.png",
  sportsbook: "/images/products/sportsbook.png",
  "crypto-casino": "/images/products/crypto-casino.png",
  "affiliate-system": "/images/products/affiliate-system.png",
  "agent-system": "/images/products/agent-system.png",
  "game-aggregator": "/images/products/game-aggregator.png",
  "telegram-casino": "/images/products/telegram-casino.png",
  "sweepstakes-casino": "/images/products/sweepstakes-casino.png",
  "casino-api": "/images/products/casino-api.png",
  turnkey: "/images/products/turnkey.png",
  "legal-services": "/images/products/legal-services.png",
  "gamification-and-loyalty": "/images/products/gamification-and-loyalty.png",
  "betting-api": "/images/products/betting-api.png",
  "aml-kyc": "/images/products/aml-kyc.png",
  "game-providers": "/images/products/game-providers.png",
  partners: "/images/products/partners.png",
  "about-us": "/images/products/company.png",
  blog: "/images/products/company.png",
  events: "/images/products/company.png",
  careers: "/images/products/company.png",
  "terms-and-conditions": "/images/products/legal-services.png",
  "privacy-policy": "/images/products/legal-services.png",
  "cookie-policy": "/images/products/legal-services.png",
  "responsible-gaming": "/images/products/legal-services.png",
  "intellectual-property-disclaimer": "/images/products/legal-services.png",
};

const deployObjects: Record<string, string> = {
  turnkey: "/images/deploy/turnkey.png",
  "casino-api": "/images/deploy/casino-api.png",
  sportsbook: "/images/deploy/sportsbook.png",
  "crypto-casino": "/images/deploy/crypto-casino.png",
};

const newsStills: Record<string, string> = {
  "news-latam": "/images/news/news-latam.png",
  "news-crash": "/images/news/news-crash.png",
  "news-ontario": "/images/news/news-ontario.png",
  "news-agent": "/images/news/news-agent.png",
  "news-predict": "/images/news/news-predict.png",
  "kb-budget": "/images/news/kb-budget.png",
  "kb-wallet": "/images/news/kb-wallet.png",
  "kb-migration": "/images/news/kb-migration.png",
  "kb-abuse": "/images/news/kb-abuse.png",
  "kb-ggr": "/images/news/kb-ggr.png",
};

export const seals = [
  "/images/seals/seal-01.png",
  "/images/seals/seal-02.png",
  "/images/seals/seal-03.png",
  "/images/seals/seal-04.png",
] as const;

export const WHY_CHOOSE_ART = "/images/why-choose.png";
export const GET_IN_TOUCH_ART = "/images/get-in-touch.png";
export const HERO_LETTER = "/images/hero-letter-b.png";
/** Catalogue wall composited from the shipping game covers. */
export const HERO_BACKDROP = "/images/hero-catalogue.jpg";
/** Full-bleed homepage hero illustration. */
export const HERO_ART = "/images/hero-brrr.jpg";
/** Games page banner — carries its own title and torn lower edge. */
export const GAMES_BANNER = "/images/games-banner.jpg";

export function objectSrc(slug: string): string {
  return productObjects[slug] ?? FALLBACK_OBJECT;
}

export function deploySrc(slug: string): string {
  return deployObjects[slug] ?? objectSrc(slug);
}

export function newsSrc(seed: string): string {
  return newsStills[seed] ?? FALLBACK_OBJECT;
}
