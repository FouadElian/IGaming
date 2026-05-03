"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Testimonial = {
  quote: string;
  author: string;
  role: string;
  brand: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "We migrated our entire casino vertical in under a quarter. Time-to-market for new jurisdictions went from months to weeks.",
    author: "A. Morales",
    role: "Chief Product Officer",
    brand: "Aurora Bet",
  },
  {
    quote:
      "The aggregator alone replaced four contracts and a full integration team. The ops console is the part our analysts won&rsquo;t shut up about.",
    author: "S. Park",
    role: "Director of iGaming",
    brand: "Northstar Gaming",
  },
  {
    quote:
      "Their compliance flows passed our internal MGA audit on the first pass — that has never happened to us with any other platform.",
    author: "R. Khoury",
    role: "Head of Regulatory",
    brand: "Crescent Play",
  },
  {
    quote:
      "Latency is the most underrated feature in this industry. Live tables feel instant. Our retention curves moved.",
    author: "L. Andersen",
    role: "VP Engineering",
    brand: "Velvet Reels",
  },
];

const easing = [0.22, 1, 0.36, 1] as const;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % testimonials.length);
  }, []);
  const prev = useCallback(() => {
    setDirection(-1);
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const t = setInterval(next, 7000);
    return () => clearInterval(t);
  }, [next]);

  const current = testimonials[index];

  return (
    <section className="relative border-b border-border/60 bg-background-soft/50 py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionHeading
            eyebrow="Customer stories"
            title="Operators choose us, then they tell their peers"
            description="Built and refined alongside the operators that run on us — every quarter."
            className="max-w-md"
          />

          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/60 p-8 sm:p-12">
              <Quote className="absolute right-8 top-8 size-12 text-accent/20" />
              <div className="relative min-h-[12rem]">
                <AnimatePresence custom={direction} mode="wait">
                  <motion.blockquote
                    key={index}
                    custom={direction}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.45, ease: easing }}
                    className="text-pretty text-xl leading-relaxed text-foreground sm:text-2xl"
                    dangerouslySetInnerHTML={{
                      __html: `&ldquo;${current.quote}&rdquo;`,
                    }}
                  />
                </AnimatePresence>
              </div>

              <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-border pt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${index}-meta`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: easing }}
                  >
                    <p className="text-base font-semibold text-foreground">
                      {current.author}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {current.role} &middot;{" "}
                      <span className="text-foreground">{current.brand}</span>
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-border-strong bg-background/70 text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-border-strong bg-background/70 text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index
                      ? "w-8 bg-accent"
                      : "w-3 bg-border-strong hover:bg-muted"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
