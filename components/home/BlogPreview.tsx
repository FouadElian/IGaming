import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealItem, RevealStagger } from "@/components/ui/Reveal";

const posts = [
  {
    tag: "Regulation",
    title: "What the 2026 Brazilian iGaming framework changes for operators",
    excerpt:
      "A practical breakdown of licensing, taxation and content gating for operators entering Brazil this year.",
    minutes: 6,
  },
  {
    tag: "Product",
    title: "Crash games, plinko, and the new shape of casino retention",
    excerpt:
      "How instant-win mechanics are pulling session lengths and reshaping content portfolios in 2026.",
    minutes: 8,
  },
  {
    tag: "Engineering",
    title: "Designing a wallet for 1 million concurrent bets per minute",
    excerpt:
      "Inside the architecture decisions behind the platform&rsquo;s settlement engine and event store.",
    minutes: 11,
  },
  {
    tag: "Compliance",
    title: "AML in iGaming: shifting from rule-based to risk-based",
    excerpt:
      "Why the next wave of regulators expect dynamic, behavior-driven KYC and how to get there.",
    minutes: 7,
  },
];

export function BlogPreview() {
  return (
    <section className="relative border-b border-border/60 py-24 sm:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Insights"
            title="Field notes from the iGaming frontier"
            className="max-w-2xl"
          />
          <Link
            href="/company/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
          >
            All articles
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <RevealStagger
          as="ul"
          stagger={0.06}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {posts.map((p) => (
            <RevealItem as="li" key={p.title}>
              <Link
                href="/company/blog"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/55 transition-colors hover:border-accent/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(168,92,247,0.45), rgba(34,211,238,0.25) 60%, rgba(88,28,135,0.6))",
                    }}
                  />
                  <div className="absolute inset-0 bg-noise opacity-20" />
                  <div className="absolute left-4 top-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur">
                      {p.tag}
                    </span>
                  </div>
                  <ArrowUpRight className="absolute right-4 top-4 size-5 -translate-x-1 translate-y-1 text-white opacity-0 transition-all group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent">
                    {p.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-relaxed text-muted"
                    dangerouslySetInnerHTML={{ __html: p.excerpt }}
                  />
                  <p className="mt-auto pt-6 text-xs font-medium uppercase tracking-widest text-muted">
                    {p.minutes} min read
                  </p>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
