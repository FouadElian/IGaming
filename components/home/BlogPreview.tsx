import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { Reveal } from "@/components/ui/Reveal";

const posts = [
  {
    tag: "Regulation",
    title: "What the 2026 Brazilian iGaming framework changes for operators",
    date: "Sep 9, 2026",
    author: "I. Radchenko",
  },
  {
    tag: "Product",
    title: "Crash games, plinko, and the new shape of casino retention",
    date: "Sep 4, 2026",
    author: "P. Mikhalenia",
  },
  {
    tag: "Engineering",
    title: "Designing a wallet for 1 million concurrent bets per minute",
    date: "Sep 3, 2026",
    author: "I. Radchenko",
  },
  {
    tag: "Compliance",
    title: "AML in iGaming: shifting from rule-based to risk-based",
    date: "Sep 2, 2026",
    author: "L. Andersen",
  },
];

export function BlogPreview() {
  return (
    <Section tone="dark">
      <Container>
        <Reveal>
          <h2 className="display-lg text-foreground">News</h2>
        </Reveal>

        <RevealStagger
          as="ul"
          stagger={0.06}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {posts.map((p, i) => (
            <RevealItem as="li" key={p.title}>
              <Link href="/company/blog" className="group flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-card">
                  {/* Placeholder art — the source uses photography here.
                      Offset per card so the row does not read as one image. */}
                  <div
                    className="absolute -inset-[30%] bg-brand-sweep transition-transform duration-700 group-hover:scale-105"
                    style={{ transform: `rotate(${i * 47}deg) scale(1.15)` }}
                  />
                  <div className="absolute inset-0 bg-black/25" />
                  <span className="absolute left-4 top-4 rounded-card bg-black/70 px-2.5 py-1 text-xs text-white">
                    {p.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-[1.0625rem] leading-snug text-foreground transition-colors group-hover:text-accent">
                  {p.title}
                </h3>
                <p className="mt-auto pt-4 text-xs text-muted">
                  {p.date} &nbsp;&nbsp; {p.author}
                </p>
              </Link>
            </RevealItem>
          ))}
        </RevealStagger>

        <Reveal delay={0.1} className="mt-12">
          <Link
            href="/company/blog"
            className="inline-flex items-center gap-2 rounded-card border border-border-strong px-5 py-2.5 text-[0.8125rem] font-medium text-foreground transition-colors hover:border-foreground/45"
          >
            All News
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
