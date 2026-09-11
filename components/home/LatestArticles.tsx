import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { articles } from "@/lib/news";

/**
 * Hacksaw's Latest Articles: centered condensed heading, a stacked list,
 * titles take the lime marker swipe on hover, one "All articles" button.
 */
export function LatestArticles() {
  return (
    <Section tone="paper">
      <Container>
        <Reveal>
          <header className="mx-auto max-w-[40rem] text-center">
            <h2 className="display-xl text-ink">Latest articles</h2>
            <p className="dek mt-5 text-muted">
              New jurisdictions, new operators, new titles. The next drop is
              already in certification.
            </p>
          </header>
        </Reveal>

        <div className="mx-auto mt-14 max-w-3xl">
          {articles.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.04}>
              <Link
                href={item.href}
                className="group block border-b border-[rgba(11,11,15,0.12)] py-8 first:border-t"
              >
                <h3 className="text-[1.125rem] leading-snug font-bold text-ink">
                  <span className="transition-none group-hover:marker-swipe">
                    {item.title}
                  </span>
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  {item.dek}
                </p>
                <p className="mt-4 text-[0.75rem] text-muted">{item.date}</p>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex justify-center">
            <ButtonLink href="/news" variant="invert">
              All articles
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
