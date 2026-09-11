import { Container } from "@/components/ui/Container";
import { CoverImage } from "@/components/ui/CoverImage";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Hacksaw's OpenRGS band: a full-bleed illustrated panel, condensed heading,
 * two-line dek and one button. Original artwork — no third-party characters.
 */
export function StudioProgram() {
  return (
    <section
      data-tone="paper"
      className="relative isolate overflow-hidden text-ink"
    >
      <CoverImage
        src="/images/studio-program.jpg"
        sizes="100vw"
        className="-z-10"
      />

      <Container className="relative py-24 text-center lg:py-32">
        <Reveal>
          <p className="label-caps text-ink/55">
            Let us help you get your games to market
          </p>
          <h2 className="display-xl mt-4">Studio partnership</h2>
          <p className="dek mx-auto mt-6 max-w-[48ch] text-ink/75">
            Licensing, infrastructure, certification, translations and
            distribution on our RGS. You make the game. We get it live with
            operators.
          </p>
          <ButtonLink href="/studio" variant="invert" className="mt-10">
            More about Studio
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
