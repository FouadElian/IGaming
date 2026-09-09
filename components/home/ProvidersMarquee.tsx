import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Marquee } from "@/components/ui/Marquee";

const row1 = [
  "Pragmatic",
  "Evolution",
  "NetEnt",
  "Microgaming",
  "Play’n GO",
  "Hacksaw",
  "Nolimit City",
  "Push Gaming",
  "Relax Gaming",
  "Yggdrasil",
  "Quickspin",
  "Endorphina",
];

const row2 = [
  "BetSoft",
  "Habanero",
  "BGaming",
  "Wazdan",
  "Spinomenal",
  "ELK Studios",
  "iSoftBet",
  "Booongo",
  "EGT Digital",
  "Red Tiger",
  "Big Time Gaming",
  "Stakelogic",
];

function LogoChip({ name }: { name: string }) {
  return (
    <div className="flex h-18 min-w-[11.5rem] items-center justify-center rounded-card border border-border bg-surface px-7 text-base text-foreground/80 transition-colors hover:border-border-strong hover:text-foreground">
      {name}
    </div>
  );
}

export function ProvidersMarquee() {
  return (
    <Section tone="dark">
      <Container>
        <SectionHeading
          title="800+ Partners & Clients"
          description="Our clients get award-winning gaming products and exceptional service through our experienced teams."
        />
      </Container>

      <div className="mt-14 flex flex-col gap-5">
        <Marquee speed={54}>
          {row1.map((n) => (
            <LogoChip key={n} name={n} />
          ))}
        </Marquee>
        <Marquee speed={62} reverse className="pl-24">
          {row2.map((n) => (
            <LogoChip key={n} name={n} />
          ))}
        </Marquee>
      </div>
    </Section>
  );
}
