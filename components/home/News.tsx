"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { CoverImage } from "@/components/ui/CoverImage";
import { newsSrc } from "@/lib/media";
import { cn } from "@/lib/cn";

/**
 * SOFTSWISS's news block: a tabbed heading where the active tab is underlined
 * and the inactive one is muted, then a horizontal card rail with date and
 * author, an "All news" button left and circular arrows right. Card titles
 * take Hacksaw's lime marker swipe on hover.
 */
type Item = {
  title: string;
  date: string;
  author: string;
  seed: string;
  isNew?: boolean;
};

const news: Item[] = [
  {
    title: "BRRR goes live with Betstro across three LatAm markets",
    date: "Sep 7, 2026",
    author: "Irina Radchenko",
    seed: "news-latam",
    isNew: true,
  },
  {
    title: "Crash and instant-win now native to the aggregator",
    date: "Sep 4, 2026",
    author: "Pavel Mikhalenia",
    seed: "news-crash",
  },
  {
    title: "Ontario certification completed for the core platform",
    date: "Sep 2, 2026",
    author: "Irina Radchenko",
    seed: "news-ontario",
  },
  {
    title: "Agent System rebuilt for high-volume retail networks",
    date: "Aug 28, 2026",
    author: "Marta Nowak",
    seed: "news-agent",
  },
  {
    title: "Prediction markets enter closed beta with six operators",
    date: "Aug 21, 2026",
    author: "Pavel Mikhalenia",
    seed: "news-predict",
  },
];

const knowledge: Item[] = [
  {
    title: "How to budget a sportsbook launch in a Tier-1 market",
    date: "Sep 5, 2026",
    author: "BRRR Research",
    seed: "kb-budget",
  },
  {
    title: "Wallet architecture for multi-brand operators",
    date: "Aug 30, 2026",
    author: "BRRR Research",
    seed: "kb-wallet",
  },
  {
    title: "A practical guide to zero-downtime platform migration",
    date: "Aug 24, 2026",
    author: "BRRR Research",
    seed: "kb-migration",
  },
  {
    title: "Bonus abuse: detection patterns that actually hold up",
    date: "Aug 18, 2026",
    author: "BRRR Research",
    seed: "kb-abuse",
  },
  {
    title: "Reading GGR: the metrics operators misread most",
    date: "Aug 11, 2026",
    author: "BRRR Research",
    seed: "kb-ggr",
  },
];

const tabs = [
  { id: "news", label: "News", items: news },
  { id: "kb", label: "Knowledge base", items: knowledge },
] as const;

export function News() {
  const [active, setActive] = useState<"news" | "kb">("news");
  const railRef = useRef<HTMLDivElement>(null);

  const items = tabs.find((t) => t.id === active)?.items ?? news;

  function scrollBy(dir: 1 | -1) {
    railRef.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  }

  return (
    <Section>
      <Container>
        {/* The tabs are buttons, so the section needs a heading of its own for
            document structure. */}
        <h2 className="sr-only">News and knowledge base</h2>
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              aria-pressed={active === t.id}
              className={cn(
                "wide-xl border-b-2 pb-2 transition-colors duration-200",
                active === t.id
                  ? "border-white text-foreground"
                  : "border-transparent text-muted hover:text-muted-strong",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </Container>

      <div className="mt-14 lg:mt-16">
        <div
          ref={railRef}
          className="rail gap-5 px-5 pb-2 sm:px-8 lg:px-[max(2.5rem,calc((100vw-87.5rem)/2+2.5rem))]"
        >
          {items.map((item) => (
            <article
              key={item.seed}
              className="rail-item group w-[19rem] pr-0 sm:w-[21rem]"
            >
              <Link href="/company/blog" className="block">
                <div className="rounded-card relative aspect-[16/10] w-full overflow-hidden">
                  <CoverImage src={newsSrc(item.seed)} sizes="21rem" />
                  {item.isNew ? (
                    <span className="rounded-card label-caps absolute left-3 top-3 bg-accent px-2.5 py-1 text-[0.625rem] text-on-accent">
                      New
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-5 text-[1.0625rem] leading-snug font-bold">
                  <span className="transition-none group-hover:marker-swipe">
                    {item.title}
                  </span>
                </h3>
                <p className="mt-4 flex flex-wrap gap-x-5 text-[0.75rem] text-muted">
                  <span>{item.date}</span>
                  <span>{item.author}</span>
                </p>
              </Link>
            </article>
          ))}
        </div>

        <Container className="mt-10 flex items-center justify-between gap-6">
          <ButtonLink href="/company/blog" variant="invert">
            All news
          </ButtonLink>
          <div className="flex gap-2">
            <RailButton label="Previous" onClick={() => scrollBy(-1)}>
              <ChevronLeft className="size-5" />
            </RailButton>
            <RailButton label="Next" onClick={() => scrollBy(1)}>
              <ChevronRight className="size-5" />
            </RailButton>
          </div>
        </Container>
      </div>
    </Section>
  );
}

function RailButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-11 items-center justify-center rounded-full border border-rule-strong text-foreground transition-colors duration-200 hover:border-accent hover:text-accent-fg"
    >
      {children}
    </button>
  );
}
