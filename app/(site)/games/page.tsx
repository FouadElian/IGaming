import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { GameTile } from "@/components/home/LatestGames";
import { CoverImage } from "@/components/ui/CoverImage";
import { gameCategories, gamesInCategory } from "@/lib/games";
import { GAMES_BANNER } from "@/lib/media";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Games",
  description:
    "Slots, scratchcards and instant-win titles from BRRR Games — certified for regulated markets.",
};

export default async function GamesPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const active = cat && cat !== "all" ? cat : "all";
  const list = gamesInCategory(active);

  return (
    <>
      {/* The banner carries its own title and its own torn lower edge, which
          tears straight into the white catalogue below. The box is locked to
          the artwork's 3:1 so the tear is never cropped off. Narrow
          viewports take a 2:1 box instead — that crops the side scenery but
          keeps the tear, rather than squeezing the band into a sliver. */}
      <div className="relative aspect-[2/1] w-full sm:aspect-[3/1]">
        <CoverImage src={GAMES_BANNER} sizes="100vw" priority />
      </div>

      <Section tone="paper" pad="tight">
        <Container>
          <h1 className="sr-only">Games</h1>
          <p className="dek mx-auto max-w-[46ch] text-center text-muted">
            The live catalogue. Every title runs on the same RGS, with certified
            RTP and monthly releases.
          </p>

          <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {gameCategories.map((c) => {
              const href = c.slug === "all" ? "/games" : `/games?cat=${c.slug}`;
              const isActive = active === c.slug;
              return (
                <li key={c.slug}>
                  <Link
                    href={href}
                    className={cn(
                      "label-caps border-b-2 pb-2 transition-colors duration-200",
                      isActive
                        ? "border-ink text-ink"
                        : "border-transparent text-ink/40 hover:text-ink",
                    )}
                  >
                    {c.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {list.length === 0 ? (
            <p className="mt-16 text-center text-muted">
              Nothing in this category yet. The next title is in certification.
            </p>
          ) : (
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              {list.map((game) => (
                <GameTile key={game.slug} game={game} />
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
