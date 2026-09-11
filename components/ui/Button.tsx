import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes, ReactNode } from "react";

/**
 * The blend overturns Hacksaw's "accent is never a fill" rule: SOFTSWISS
 * fills its primary CTA with the brand accent, so `solid` is lime. Because lime
 * is light, text on it is always ink — white on lime is 1.15:1. Hacksaw's
 * black/white pair survives as `invert`, which flips with the band tone.
 * Radius is 12px — SOFTSWISS measures 12.5992px.
 */
type Variant = "solid" | "invert" | "outline";

const base =
  "inline-flex items-center justify-center rounded-card label-caps whitespace-nowrap px-7 py-3.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants: Record<Variant, string> = {
  solid: "bg-accent text-on-accent hover:bg-accent-hover",
  invert: "bg-btn-bg text-btn-fg hover:bg-accent hover:text-on-accent",
  outline:
    "border border-rule-strong bg-transparent text-foreground hover:border-accent hover:text-accent-fg",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

export function Button({
  variant = "solid",
  className,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], className)} {...rest} />
  );
}

export function ButtonLink({
  href,
  variant = "solid",
  className,
  children,
}: CommonProps & { href: string }) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}
