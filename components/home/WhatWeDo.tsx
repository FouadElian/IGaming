import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SplitHeading } from "@/components/ui/SectionHeading";
import { CoverImage } from "@/components/ui/CoverImage";

const categories = [
  {
    title: "Slots",
    href: "/games?cat=slots",
    src: "/images/what-we-do/slots.jpg",
    dek: "Mobile-first games with certified RTP and themes built to hold a session.",
  },
  {
    title: "Scratchcards",
    href: "/games?cat=scratchcards",
    src: "/images/what-we-do/scratchcards.jpg",
    dek: "Scratch and win — instant reveal, stacked prizes, app and retail.",
  },
  {
    title: "Instant win",
    href: "/games?cat=instant-win",
    src: "/images/what-we-do/instant-win.jpg",
    dek: "Cash out early or hold your nerve. The player stays in control.",
  },
] as const;

export function WhatWeDo() {
  return (
    <Section tone="paper" className="overflow-hidden">
      <Container>
        <Reveal>
          <SplitHeading
            voice="condensed"
            title="What we do"
            body="We build slots, scratchcards and instant-win games for licensed operators. Titles run on our remote gaming server — the same stack that handles certification, wallets and distribution."
          />
        </Reveal>
      </Container>

      <div className="relative mt-14 lg:mt-16">
        <div
          aria-hidden
          className="bg-band-accent absolute inset-x-0 top-[28%] h-[48%]"
        />

        <Container className="relative">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {categories.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05} className="h-full">
                <Link
                  href={c.href}
                  className="rounded-card relative flex aspect-[3/4] flex-col justify-end overflow-hidden bg-ink text-white"
                >
                  <CoverImage
                    src={c.src}
                    sizes="(min-width: 768px) 30vw, 100vw"
                    position="top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
                  <div className="relative px-6 pt-8 pb-8 text-center">
                    <h3 className="display-md">{c.title}</h3>
                    <p className="mx-auto mt-3 max-w-[28ch] text-[0.9375rem] leading-relaxed text-white/80">
                      {c.dek}
                    </p>
                    <span className="rounded-card label-caps mt-6 inline-flex bg-white px-6 py-2.5 text-ink">
                      Try them now
                    </span>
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
