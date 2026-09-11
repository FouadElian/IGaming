import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SplitHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/layout/PageHero";
import { CoverImage } from "@/components/ui/CoverImage";
import { PlusMark } from "@/components/ui/PlusMark";
import { objectSrc } from "@/lib/media";

/**
 * Shared shell for the product / solution / partner / company / legal routes
 * until their real copy lands. Same grammar as the homepage: black band with a
 * wide title, split heading, then numbered detail rows.
 */
const points = [
  {
    title: "One remote gaming server",
    body: "Slots, scratchcards and instant-win titles share the same wallet, reporting and certification path. Nothing is reconciled between stacks.",
  },
  {
    title: "Certified where you operate",
    body: "Maintained certifications in 35 regulated jurisdictions. Opening a market is a configuration change, not a project.",
  },
  {
    title: "Built for operators",
    body: "Catalogue, localisation and commercial paper sit with us. Your team runs the player-facing brand.",
  },
];

export function PlaceholderPage({
  title,
  eyebrow,
  seed,
}: {
  title: string;
  eyebrow?: string;
  seed?: string;
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        dek="Full detail for this page is in production. In the meantime, here is how this part of the studio fits with the rest of the catalogue."
      />

      <Section>
        <Container>
          <Reveal>
            <SplitHeading
              title="How it works"
              body="Every part of the studio sits on the same remote gaming server: one wallet, one reporting layer, one certification path. Operators take the games; studios take the distribution."
            />
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <div className="rounded-card relative aspect-square w-full overflow-hidden border border-rule bg-ink-soft">
                <CoverImage
                  src={objectSrc(seed ?? title)}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <PlusMark className="absolute bottom-6 left-6 text-muted" />
              </div>
            </Reveal>

            <div className="lg:col-span-6 lg:col-start-7">
              {points.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.05}>
                  <div className="grid grid-cols-[3rem_1fr] gap-4 border-b border-rule py-7">
                    <span className="index-number pt-1 text-[1.125rem]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="wide-md">{p.title}</h3>
                      <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                        {p.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
              <ButtonLink href="/contact" className="mt-10">
                Get in touch
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
