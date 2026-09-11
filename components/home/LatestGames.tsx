import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { CoverImage } from "@/components/ui/CoverImage";
import { Volatility } from "@/components/ui/Volatility";
import {
  featuredGame,
  gameHref,
  latestTiles,
  type Game,
} from "@/lib/games";

/**
 * Hacksaw Latest Games: condensed heading, a 16:9 featured panel with
 * "Try it now", then a 4-up of square titles with volatility marks.
 */
export function LatestGames() {
  return (
    <Section tone="paper" pad="tight">
      <Container>
        <div className="mx-auto max-w-[62rem]">
        <Reveal>
          <header className="mx-auto max-w-[40rem] text-center">
            <h2 className="display-md text-ink">Latest games</h2>
            <p className="dek mt-4 text-muted">
              We offer a range of slots and instant-win games with monthly
              releases. Look out for the next drop.
            </p>
          </header>
        </Reveal>

        <Reveal>
          <FeaturedGame game={featuredGame} />
        </Reveal>

        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {latestTiles.map((game, i) => (
            <Reveal key={game.slug} delay={i * 0.04}>
              <GameTile game={game} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/games" variant="invert">
              View all games
            </ButtonLink>
          </div>
        </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function FeaturedGame({ game }: { game: Game }) {
  return (
    <Link
      href={gameHref(game.slug)}
      className="rounded-card mt-6 block overflow-hidden bg-ink"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <CoverImage
          src={game.featuredSrc ?? game.src}
          sizes="(min-width: 1024px) 62rem, calc(100vw - 2.5rem)"
          priority
        />
      </div>
      <div className="flex items-center justify-between gap-4 px-5 py-3.5 text-white">
        <p className="text-[0.9375rem] font-bold">{game.title}</p>
        <Volatility level={game.volatility} />
      </div>
    </Link>
  );
}

export function GameTile({ game }: { game: Game }) {
  return (
    <Link
      href={gameHref(game.slug)}
      aria-label={game.title}
      className="block w-[294px]"
    >
      <div className="rounded-card overflow-hidden bg-ink">
        <div className="relative h-[400px] w-[294px] overflow-hidden">
          <CoverImage src={game.src} sizes="294px" />
        </div>
        <div className="flex items-center justify-between gap-3 px-3 py-2.5 text-white">
          <p className="truncate text-[0.8125rem] font-bold">{game.title}</p>
          <Volatility level={game.volatility} />
        </div>
      </div>
    </Link>
  );
}
