import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { CoverImage } from "@/components/ui/CoverImage";
import { Volatility } from "@/components/ui/Volatility";
import { games, gameBySlug, isValidGameSlug } from "@/lib/games";

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = gameBySlug(slug);
  return game ? { title: game.title, description: game.dek } : {};
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isValidGameSlug(slug)) notFound();
  const game = gameBySlug(slug);
  if (!game) notFound();

  return (
    <>
      <PageHero eyebrow="Games" title={game.title} dek={game.dek} />
      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="rounded-card relative mx-auto aspect-[294/400] w-full max-w-[294px] overflow-hidden bg-ink-soft lg:col-span-5 lg:mx-0">
              <CoverImage
                src={game.src}
                sizes="294px"
              />
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="label-caps text-muted">
                {game.category.replaceAll("-", " ")}
              </p>
              <div className="mt-6 flex items-center gap-4 text-ink">
                <span className="text-[0.9375rem] text-muted">Volatility</span>
                <Volatility level={game.volatility} />
              </div>
              <p className="mt-8 text-[1.0625rem] leading-relaxed text-muted">
                {game.dek} Certified RNG on the same remote gaming server as
                the rest of the catalogue.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href="/contact">Talk to us</ButtonLink>
                <ButtonLink href="/games" variant="outline">
                  All games
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
