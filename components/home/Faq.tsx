"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SplitHeading } from "@/components/ui/SectionHeading";
import { contactEmail } from "@/lib/navigation";
import { cn } from "@/lib/cn";

/**
 * SOFTSWISS's most distinctive component. Numbered rows with an accent index
 * and a light wide question — and the open row **inverts from black to white**
 * rather than just expanding. That inversion is the whole point, so the row
 * sets `data-tone` and lets the tokens flip the entire subtree.
 */
const faqs = [
  {
    q: "What does the BRRR product portfolio include?",
    a: "Four core products — Casino Platform, Sportsbook, Game Aggregator and Prediction Markets — plus the Affiliate System as a partner product. Each integrates with the next, so solutions are simply the ways we deliver that portfolio against your licensing requirements and integration method.",
  },
  {
    q: "Can BRRR products work as standalone solutions?",
    a: "Yes. Every module runs standalone against your existing wallet through our API. Operators commonly start with the aggregator or the sportsbook and migrate the rest of the stack later, with no downtime during the cutover.",
  },
  {
    q: "What launch models and integration methods are available?",
    a: "Turnkey on our licence, integration against your own, or a hybrid where we supply the platform and you retain payments. A turnkey brand goes live in six to eight weeks; a self-licensed integration typically takes ten to twelve, most of which is certification rather than engineering.",
  },
  {
    q: "How does BRRR support regulated market entry?",
    a: "We maintain certifications in 35 jurisdictions centrally, so opening a market is a configuration change rather than a project. Our compliance team handles the submission, the technical adaptations and the ongoing reporting obligations.",
  },
  {
    q: "Who owns the player data?",
    a: "You do. Data is held in your own tenant, exportable in full at any time, and we never resell or aggregate it across operators.",
  },
  {
    q: "What compliance and security standards are supported?",
    a: "Tier-1 licensing standards, GLI-19 tested RNG, ISO 27001 information security and PCI DSS Level 1 for payment handling, with independent penetration testing twice a year.",
  },
] as const;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <Section pad="none" className="pt-20 pb-14 lg:pt-28 lg:pb-16">
        <Container>
          <SplitHeading
            title="FAQ"
            body="Clear answers about BRRR products, support and compliance."
          />
        </Container>
      </Section>

      <div>
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div
              key={f.q}
              data-tone={isOpen ? "paper" : "ink"}
              className="border-b border-rule bg-background text-foreground transition-colors duration-200"
            >
              <Container>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="grid w-full grid-cols-[3rem_1fr_2rem] items-start gap-4 py-8 text-left sm:grid-cols-[6rem_1fr_3rem] lg:py-10"
                  >
                    <span className="index-number pt-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="wide-lg max-w-[26ch]">{f.q}</span>
                    <ChevronDown
                      aria-hidden
                      className={cn(
                        "mt-2 size-5 justify-self-end transition-transform duration-200",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>
                </h3>
                {isOpen ? (
                  <div className="grid grid-cols-[3rem_1fr_2rem] gap-4 pb-10 sm:grid-cols-[6rem_1fr_3rem]">
                    <span />
                    <p className="max-w-[70ch] text-[0.9375rem] leading-relaxed text-muted">
                      {f.a}
                    </p>
                  </div>
                ) : null}
              </Container>
            </div>
          );
        })}
      </div>

      <Section pad="tight">
        <Container>
          <p className="text-[0.9375rem] text-muted">
            Need more details? Ask us directly at{" "}
            <a
              href={`mailto:${contactEmail()}`}
              className="font-bold text-foreground underline underline-offset-4 hover:text-accent-fg"
            >
              {contactEmail()}
            </a>
          </p>
        </Container>
      </Section>
    </>
  );
}
