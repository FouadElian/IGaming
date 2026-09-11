import { Container } from "@/components/ui/Container";
import type { ReactNode } from "react";

/**
 * Inner pages open with a black band carrying the title in the wide voice —
 * the same statement register as the homepage hero. Also clears the fixed
 * header.
 */
export function PageHero({
  title,
  dek,
  eyebrow,
}: {
  title: ReactNode;
  dek?: ReactNode;
  eyebrow?: string;
}) {
  return (
    <section
      data-tone="ink"
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      <div
        aria-hidden
        className="bg-hero-bloom animate-bloom absolute inset-[-30%] -z-10 opacity-70"
      />
      <Container className="pt-[152px] pb-20 lg:pt-[184px] lg:pb-28">
        {eyebrow ? <p className="label-caps text-accent-fg">{eyebrow}</p> : null}
        <h1 className="wide-hero mt-5 max-w-[16ch]">{title}</h1>
        {dek ? (
          <p className="dek mt-7 max-w-[52ch] text-muted">{dek}</p>
        ) : null}
      </Container>
    </section>
  );
}
