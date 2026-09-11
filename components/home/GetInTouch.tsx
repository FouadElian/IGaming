import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { CoverImage } from "@/components/ui/CoverImage";
import { GET_IN_TOUCH_ART } from "@/lib/media";

/**
 * SOFTSWISS closes on a full-bleed artwork panel carrying one heading, two
 * lines and a single button. Their wash is chrome-and-crimson; ours is the
 * lime equivalent. Lime is a light surface, so this panel runs `data-tone="paper"`
 * and everything on it is ink — white on lime is 1.15:1.
 */
export function GetInTouch() {
  return (
    <section
      data-tone="paper"
      className="relative isolate min-h-[22rem] overflow-hidden text-ink"
    >
      <div className="absolute inset-0 -z-10">
        <CoverImage src={GET_IN_TOUCH_ART} sizes="100vw" />
      </div>

      <Container className="py-24 lg:py-32">
        <Reveal>
          <h2 className="wide-xl max-w-[14ch]">Get in touch</h2>
          <p className="dek mt-7 max-w-[46ch] text-ink/75">
            Let&apos;s advance your iGaming business together. Reach out to
            shape a compliance-first technology strategy.
          </p>
          <ButtonLink
            href="/contact"
            variant="invert"
            className="mt-10 bg-ink text-white hover:bg-white hover:text-ink"
          >
            Contact us
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
