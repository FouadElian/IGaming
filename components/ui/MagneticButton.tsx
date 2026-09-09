"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/cn";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  className?: string;
  external?: boolean;
};

export function MagneticButton({
  href,
  children,
  variant = "primary",
  className,
  external,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 18, mass: 0.4 });

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left - rect.width / 2;
    const py = e.clientY - rect.top - rect.height / 2;
    mx.set(px * 0.12);
    my.set(py * 0.18);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  // 12px radius rectangles, 13px/500, no shadow — see DESIGN.md components.
  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-card px-5 py-2.5 text-[0.8125rem] font-medium transition-colors will-change-transform";
  const styles =
    variant === "primary"
      ? "bg-accent text-white hover:bg-accent-hover"
      : variant === "secondary"
        ? "bg-white text-black hover:bg-white/85"
        : variant === "outline"
          ? "border border-border-strong text-foreground hover:border-foreground/45"
          : "text-foreground/80 hover:text-foreground";

  const inner = (
    <motion.span
      style={{ x, y }}
      className="relative z-10 inline-flex items-center gap-2"
    >
      {children}
    </motion.span>
  );

  if (external) {
    return (
      <a
        ref={ref}
        href={href}
        target="_blank"
        rel="noreferrer"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={cn(base, styles, className)}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={href}
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(base, styles, className)}
    >
      {inner}
    </Link>
  );
}
