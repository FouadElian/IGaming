import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SplitHeading } from "@/components/ui/SectionHeading";
import { CoverImage } from "@/components/ui/CoverImage";
import { seals as sealArt } from "@/lib/media";

/**
 * SOFTSWISS's compliance block. Their seals are third-party marks we can't
 * ship, so each tile holds an original medallion plus the standard as type.
 */
const standards = [
  "MGA",
  "UKGC",
  "Ontario AGCO",
  "Curaçao GCB",
  "Malta B2B",
  "GLI-19 tested",
  "ISO 27001",
  "PCI DSS L1",
  "eCOGRA",
  "SBGA Brazil",
  "Danish SL",
  "Romania ONJN",
] as const;

export function Compliance() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SplitHeading
            title="Compliance"
            body="BRRR solutions ensure compliance with Tier-1 licensing standards and operational confidence in regulated markets."
          />
        </Reveal>

        <Reveal>
          <ul className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-16 lg:grid-cols-4">
            {standards.map((s, i) => (
              <li
                key={s}
                className="rounded-card flex flex-col items-center justify-center gap-3 border border-rule px-4 py-6"
              >
                <div className="relative size-14 overflow-hidden sm:size-16">
                  <CoverImage
                    src={sealArt[i % sealArt.length]}
                    sizes="64px"
                    fit="contain"
                  />
                </div>
                <span className="label-caps text-[0.75rem] text-white/60">
                  {s}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}
