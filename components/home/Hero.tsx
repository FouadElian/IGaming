import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CoverImage } from "@/components/ui/CoverImage";
import { ButtonLink } from "@/components/ui/Button";
import { HERO_ART } from "@/lib/media";

/**
 * Full-bleed illustrated hero: the artwork carries the frame and the copy
 * sits centred in the clear sky between the characters, condensed voice in
 * ink. A scrim under the type keeps it legible wherever the crop lands — the
 * sky is bright at the top of the frame and busy toward the horizon.
 *
 * The band is light, so the header has to stay solid over it (see Header).
 */
export function Hero() {
  return (
    <section
      data-tone="paper"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden text-ink"
    >
      <CoverImage src={HERO_ART} sizes="100vw" priority className="-z-20" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(62%_58%_at_50%_44%,rgba(255,255,255,0.86),rgba(255,255,255,0.5)_58%,transparent_100%)]"
      />

      <Container className="py-28 text-center lg:py-32">
        <p className="label-caps text-ink/55">Play · Build · Together</p>
        <h1 className="display-xl mx-auto mt-5 max-w-[15ch]">
          Games for a brighter tomorrow
        </h1>
        <p className="dek mx-auto mt-6 max-w-[48ch] text-ink/75">
          At BRRR Games we build slots, scratchcards and instant-win titles for
          licensed operators — certified, wallet-ready and live in +35 markets.
        </p>
        <ButtonLink href="/games" className="mt-10">
          Explore our games
        </ButtonLink>
      </Container>

      <a
        href="#intro"
        aria-label="Scroll to content"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink/45 transition-colors duration-200 hover:text-ink"
      >
        <ChevronDown className="animate-nudge size-9" strokeWidth={2} />
      </a>
    </section>
  );
}
