"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const faqs = [
  {
    q: "What does the product portfolio include?",
    a: "Four products: Casino Platform, Sportsbook, Game Aggregator and Affiliate System. Each integrates with the next, so they can be run standalone or as one interoperable ecosystem.",
  },
  {
    q: "Can the products work as standalone modules?",
    a: "Yes. Every product is independently deployable against your existing platform, and shares one player wallet, one identity and one analytics layer when deployed together.",
  },
  {
    q: "Which markets are you licensed for?",
    a: "The platform is certified across 38 regulated markets, including MGA, UKGC, ONJN Romania, SPA Brazil and the Western Cape Gambling & Racing Board.",
  },
  {
    q: "How long does migration take?",
    a: "Typical turnkey launches go live in 8 weeks. Migrations from an incumbent provider run zero-downtime, with player balances and history carried across.",
  },
  {
    q: "What support do operators get after launch?",
    a: "24/7 managed support, a dedicated technical account manager, and a quarterly roadmap review covering content, payments and regulatory changes.",
  },
];

const easing = [0.22, 1, 0.36, 1] as const;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <Section tone="dark" pad="tight">
        <Container>
          <SectionHeading
            title="FAQ"
            description="Find clear answers about our products, support, and compliance."
          />
        </Container>
      </Section>

      <ul>
        {faqs.map((item, i) => {
          const isOpen = open === i;
          return (
            // The open row inverts to the light band — the row divider is the
            // band edge itself, so there are no borders between rows.
            <li key={item.q} data-tone={isOpen ? "light" : "dark"}>
              <div className="bg-background text-foreground transition-colors">
                <Container>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="grid w-full grid-cols-[3rem_1fr_2rem] items-start gap-4 py-8 text-left sm:grid-cols-[6rem_1fr_2rem]"
                  >
                    <span className="text-2xl text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="display-md text-foreground">{item.q}</span>
                    <ChevronDown
                      className={`mt-1 size-5 justify-self-end text-foreground transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: easing }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-3xl pb-9 text-sm leading-relaxed text-muted sm:ml-24">
                          {item.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </Container>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
