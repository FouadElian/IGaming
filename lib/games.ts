export type Game = {
  slug: string;
  title: string;
  volatility: 1 | 2 | 3 | 4 | 5;
  src: string;
  featuredSrc?: string;
  category: "slots" | "scratchcards" | "instant-win";
  dek: string;
};

export const games: Game[] = [
  {
    slug: "gummy-secrets",
    title: "Gummy Secrets",
    volatility: 3,
    src: "/images/games/gummy-secrets.png",
    featuredSrc: "/images/games/gummy-secrets-hero-4k.jpg",
    category: "instant-win",
    dek: "Pick a door, take the multiplier, or cash out. The gummy bear does not share.",
  },
  {
    slug: "chicken-road-2",
    title: "Chicken Road 2",
    volatility: 4,
    src: "/images/games/chicken-road-2.png",
    category: "instant-win",
    dek: "The chicken is back and the traffic is worse. Cash out before it hits the road, or hold for the next multiplier.",
  },
  {
    slug: "mines",
    title: "Mines",
    volatility: 4,
    src: "/images/games/mines.png",
    category: "instant-win",
    dek: "Pick a gem, skip the bomb. The grid pays until you cash out — or it doesn't.",
  },
  {
    slug: "megablock",
    title: "Megablock",
    volatility: 3,
    src: "/images/games/megablock.png",
    category: "slots",
    dek: "Stack the storeys. Each floor the crane lands pays; the penthouse is the bonus.",
  },
  {
    slug: "crash",
    title: "Crash",
    volatility: 5,
    src: "/images/games/crash.png",
    category: "instant-win",
    dek: "Ride the rocket. Cash out before it pops, or hold for the next multiplier.",
  },
  {
    slug: "roulette",
    title: "Roulette",
    volatility: 3,
    src: "/images/games/roulette.png",
    category: "instant-win",
    dek: "One spin. Inside, outside, or a single number. The wheel does not wait.",
  },
  {
    slug: "tower",
    title: "Tower",
    volatility: 5,
    src: "/images/games/tower.png",
    category: "instant-win",
    dek: "Climb a floor, take the gem, or cash out. One wrong tile and the tower falls.",
  },
  {
    slug: "plinko-1000",
    title: "Plinko 1000",
    volatility: 4,
    src: "/images/games/plinko-1000.png",
    category: "instant-win",
    dek: "Drop the ball. A thousand paths, one pocket. Multipliers wait at the bottom.",
  },
  {
    slug: "ballonix",
    title: "Ballonix",
    volatility: 3,
    src: "/images/games/ballonix.png",
    category: "instant-win",
    dek: "Hold the balloon as it rises, or cash out before it bursts.",
  },
  {
    slug: "sweet-keno",
    title: "Sweet Keno",
    volatility: 2,
    src: "/images/games/sweet-keno.png",
    category: "instant-win",
    dek: "Pick your candies. The more that land, the sweeter the pay.",
  },
  {
    slug: "pengu-sport",
    title: "Pengu Sport",
    volatility: 3,
    src: "/images/games/pengu-sport.png",
    category: "instant-win",
    dek: "A penguin, a board, a 1M tag. Cash out on the wave or ride it out.",
  },
  {
    slug: "penalty-unlimited",
    title: "Penalty Unlimited",
    volatility: 4,
    src: "/images/games/penalty-unlimited.png",
    category: "instant-win",
    dek: "One shot, unlimited rounds. Pick a corner or take the multiplier.",
  },
];

export const featuredGame = games[0];

export const latestTiles = games.slice(1, 5);

export const gameCategories = [
  { label: "All", slug: "all" },
  { label: "Slots", slug: "slots" },
  { label: "Instant win games", slug: "instant-win" },
  { label: "Scratchcards", slug: "scratchcards" },
] as const;

export type GameCategory = (typeof gameCategories)[number]["slug"];

export function gamesInCategory(cat?: string): Game[] {
  if (!cat || cat === "all") return games;
  return games.filter((g) => g.category === cat);
}

export function gameHref(slug: string): string {
  return `/games/${slug}`;
}

export function isValidGameSlug(slug: string): boolean {
  return games.some((g) => g.slug === slug);
}

export function gameBySlug(slug: string): Game | undefined {
  return games.find((g) => g.slug === slug);
}
