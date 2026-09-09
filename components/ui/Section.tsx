import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

type SectionProps = HTMLAttributes<HTMLElement> & {
  /**
   * Which band this section sits in. Sets `data-tone`, which flips every
   * design token (background / foreground / muted / surface / border) for the
   * whole subtree — see app/globals.css.
   */
  tone?: "dark" | "light";
  /** Vertical rhythm. `none` when the section paints its own padding. */
  pad?: "default" | "tight" | "none";
};

export function Section({
  tone = "dark",
  pad = "default",
  className,
  ...rest
}: SectionProps) {
  const padding =
    pad === "none"
      ? ""
      : pad === "tight"
        ? "py-16 sm:py-20"
        : "py-18 sm:py-24 lg:py-30";

  return (
    <section
      data-tone={tone}
      className={cn(
        "relative bg-background text-foreground",
        padding,
        className,
      )}
      {...rest}
    />
  );
}

/**
 * The recurring `+` affordance pinned to the bottom-left of expandable cards.
 */
export function PlusMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "text-lg leading-none text-foreground/45 transition-colors group-hover:text-accent",
        className,
      )}
    >
      +
    </span>
  );
}
