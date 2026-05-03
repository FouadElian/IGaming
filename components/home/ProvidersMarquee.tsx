import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Marquee } from "@/components/ui/Marquee";

const row1 = [
  "Pragmatic",
  "Evolution",
  "NetEnt",
  "Microgaming",
  "Play&#39;n GO",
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
    <div
      className="flex h-16 min-w-[12rem] items-center justify-center rounded-2xl border border-border bg-surface/45 px-7 text-base font-semibold tracking-tight text-foreground/85 transition-colors hover:border-accent/40 hover:text-foreground"
      dangerouslySetInnerHTML={{ __html: name }}
    />
  );
}

export function ProvidersMarquee() {
  return (
    <section className="relative border-b border-border/60 py-24 sm:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Game providers"
          title="One contract. The entire industry."
          description="Pre-integrated studios across slots, live dealer, crash, table, instant-win and provably-fair."
        />
      </Container>

      <div className="mt-14 flex flex-col gap-6">
        <Marquee speed={48}>
          {row1.map((n) => (
            <LogoChip key={n} name={n} />
          ))}
        </Marquee>
        <Marquee speed={56} reverse>
          {row2.map((n) => (
            <LogoChip key={n} name={n} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
