"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { useHydrated } from "@/lib/use-hydrated";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
  once?: boolean;
};

const easing = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
  once = true,
}: RevealProps) {
  const hydrated = useHydrated();
  const variants: Variants = {
    hidden: { opacity: 0, y, filter: "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.7, delay, ease: easing },
    },
  };

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      {...(hydrated
        ? {
            whileInView: "show" as const,
            viewport: { once, margin: "-80px" },
          }
        : { animate: "hidden" as const })}
    >
      {children}
    </MotionTag>
  );
}

export function RevealStagger({
  children,
  className,
  stagger = 0.08,
  as = "div",
  once = true,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul" | "ol" | "section";
  once?: boolean;
}) {
  const hydrated = useHydrated();
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial="hidden"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger } },
      }}
      {...(hydrated
        ? {
            whileInView: "show" as const,
            viewport: { once, margin: "-80px" },
          }
        : { animate: "hidden" as const })}
    >
      {children}
    </MotionTag>
  );
}

export function RevealItem({
  children,
  className,
  y = 20,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  as?: "div" | "li" | "article";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      variants={{
        hidden: { opacity: 0, y, filter: "blur(4px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.6, ease: easing },
        },
      }}
    >
      {children}
    </MotionTag>
  );
}
