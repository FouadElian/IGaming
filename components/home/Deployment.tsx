import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SplitHeading } from "@/components/ui/SectionHeading";
import { PlusMark } from "@/components/ui/PlusMark";
import { CoverImage } from "@/components/ui/CoverImage";
import { deploySrc } from "@/lib/media";

/**
 * SOFTSWISS's "Deployment Options" — white band, split heading, 2×2 of light
 * cards with artwork bleeding off the left edge. Running full-bleed *behind*
 * the row is Hacksaw's colour band, the one signature from that site kept
 * inside a SOFTSWISS-structured section.
 */
const options = [
  { title: "Turnkey casino", slug: "turnkey", href: "/solutions/turnkey" },
  { title: "Casino API", slug: "casino-api", href: "/solutions/casino-api" },
  {
    title: "Turnkey sportsbook",
    slug: "sportsbook",
    href: "/products/sportsbook",
  },
  {
    title: "Crypto casino",
    slug: "crypto-casino",
    href: "/products/crypto-casino",
  },
] as const;

export function Deployment() {
  return (
    <Section tone="paper" className="overflow-hidden">
      <Container>
        <Reveal>
          <SplitHeading
            title="Deployment options"
            body="Choose between a turnkey solution or integration. Our packages include games, payments and technical support, all built to work around your existing licence."
          />
        </Reveal>
      </Container>

      <div className="relative mt-14 lg:mt-16">
        <div
          aria-hidden
          className="bg-band-accent absolute inset-x-0 top-[22%] h-[56%]"
        />

        <Container className="relative">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {options.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.05} className="h-full">
                <Link
                  href={o.href}
                  className="rounded-card group flex h-full items-stretch overflow-hidden bg-paper-soft transition-colors duration-200 hover:bg-white"
                >
                  <div className="relative min-h-[11rem] w-36 shrink-0 sm:w-44">
                    <CoverImage
                      src={deploySrc(o.slug)}
                      sizes="11rem"
                      position="left"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-8 p-7">
                    <h3 className="wide-lg text-ink">{o.title}</h3>
                    <PlusMark className="text-ink/40 group-hover:text-accent-fg" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </div>
    </Section>
  );
}
