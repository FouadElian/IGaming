import { Container } from "@/components/ui/Container";
import { Marquee } from "@/components/ui/Marquee";
import { Section } from "@/components/ui/Section";

/**
 * Hacksaw's operator strip: wordmarks in a continuous marquee on white.
 * Fictional names only — no third-party marks.
 */
const partners = [
  "NORTHGATE",
  "Betstro",
  "LUCKPOINT",
  "Vela",
  "ORBIT BET",
  "Casa Nova",
  "HIGHROLL",
  "Kestrel",
  "PLAYFORGE",
  "Meridian",
] as const;

export function Partners() {
  return (
    <Section tone="paper" pad="tight">
      <Container>
        <Marquee>
          {partners.map((name) => (
            <span
              key={name}
              className="px-8 text-[1.25rem] font-bold tracking-tight whitespace-nowrap text-ink/40"
            >
              {name}
            </span>
          ))}
        </Marquee>
      </Container>
    </Section>
  );
}
