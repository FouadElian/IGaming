"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { BrandSweep } from "@/components/ui/BrandSweep";
import { MagneticButton } from "@/components/ui/MagneticButton";

const easing = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      data-tone="dark"
      className="relative isolate overflow-hidden bg-background text-foreground"
    >
      <BrandSweep />

      <Container className="relative pb-20 pt-28 sm:pb-28 sm:pt-36 lg:pb-36 lg:pt-44">
        <div className="max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easing }}
            className="display-xl text-balance text-foreground"
          >
            iGaming
            <br />
            Technology
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easing, delay: 0.1 }}
            className="mt-7 max-w-md text-pretty text-base leading-relaxed text-muted"
          >
            Strategic technology partner and iGaming software provider for
            confident growth in regulated markets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easing, delay: 0.18 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="/demo" variant="secondary">
              Request a Demo
            </MagneticButton>
            <MagneticButton href="/products/online-casino" variant="outline">
              Explore products
            </MagneticButton>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
