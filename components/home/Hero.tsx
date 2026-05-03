"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HexField } from "@/components/ui/HexField";
import { Aurora } from "@/components/ui/Aurora";
import { MagneticButton } from "@/components/ui/MagneticButton";

const easing = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border/60">
      <Aurora />
      <HexField className="opacity-[0.45]" density="medium" />
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.06]" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(168,92,247,0.6), transparent)",
        }}
      />

      <Container className="relative pb-24 pt-24 sm:pb-32 sm:pt-32 lg:pb-40 lg:pt-40">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easing }}
              className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-foreground/5 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted-strong backdrop-blur-md"
            >
              <Sparkles className="size-3.5 text-accent" />
              Next-generation iGaming infrastructure
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easing, delay: 0.05 }}
              className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[4.25rem]"
            >
              The platform powering{" "}
              <span className="text-gradient">tomorrow&rsquo;s operators</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easing, delay: 0.12 }}
              className="mt-7 max-w-xl text-pretty text-lg text-muted-strong"
            >
              Casino, sportsbook, payments, compliance, and player engagement —
              one modular stack engineered for scale, regulation, and growth on
              every market you operate in.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easing, delay: 0.2 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="/demo">
                Request a demo
                <ArrowRight className="size-4" />
              </MagneticButton>
              <MagneticButton href="/products/online-casino" variant="outline">
                Explore products
              </MagneticButton>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: easing, delay: 0.3 }}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-medium uppercase tracking-widest text-muted"
            >
              <li className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-accent-2" />
                ISO 27001 certified
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-accent" />
                MGA &amp; UKGC ready
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-accent-2" />
                99.99% platform uptime
              </li>
            </motion.ul>
          </div>

          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: easing, delay: 0.15 }}
      className="relative mx-auto aspect-square w-full max-w-[34rem]"
    >
      <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-border-strong opacity-40" />
      <div
        className="absolute inset-6 rounded-full opacity-80"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 50%, rgba(168,92,247,0.18) 0deg, rgba(34,211,238,0.18) 120deg, transparent 240deg, rgba(168,92,247,0.18) 360deg)",
        }}
      />
      <div className="absolute inset-12 rounded-full border border-border-strong/70 bg-background-soft/70 shadow-[0_60px_120px_-30px_rgba(168,92,247,0.45)] backdrop-blur-xl" />

      <FloatingChip
        className="left-2 top-12 size-24"
        delay={0}
        accent="violet"
        label="Casino"
      />
      <FloatingChip
        className="right-4 top-24 size-20"
        delay={0.4}
        accent="cyan"
        label="Sports"
      />
      <FloatingChip
        className="left-12 bottom-10 size-20"
        delay={0.8}
        accent="cyan"
        label="Crypto"
      />
      <FloatingChip
        className="right-10 bottom-16 size-24"
        delay={1.2}
        accent="violet"
        label="Live"
      />

      <CenterBadge />
    </motion.div>
  );
}

function FloatingChip({
  className,
  delay,
  accent,
  label,
}: {
  className: string;
  delay: number;
  accent: "violet" | "cyan";
  label: string;
}) {
  const tone =
    accent === "violet"
      ? "from-accent/40 to-accent-deep/30 shadow-accent/30"
      : "from-accent-2/30 to-accent-2/5 shadow-accent-2/30";
  return (
    <motion.div
      className={`absolute flex items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br ${tone} text-[10px] font-semibold uppercase tracking-widest text-white/90 shadow-2xl backdrop-blur-md ${className}`}
      style={{ animationDelay: `${delay}s` }}
      animate={{ y: [0, -10, 0] }}
      transition={{
        duration: 5 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {label}
    </motion.div>
  );
}

function CenterBadge() {
  return (
    <div className="absolute inset-1/2 flex size-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-accent/20 blur-2xl" />
      <div className="relative flex size-32 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-accent to-accent-deep text-white shadow-[0_30px_80px_-10px_var(--accent-glow)]">
        <div className="absolute inset-2 rounded-full border border-white/10" />
        <span className="relative text-2xl font-bold tracking-tight">iG</span>
      </div>
    </div>
  );
}
