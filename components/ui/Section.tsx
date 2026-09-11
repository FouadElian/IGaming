import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

type SectionProps = HTMLAttributes<HTMLElement> & {
  /**
   * Which band this section sits in. Sets `data-tone`, which flips every
   * token for the whole subtree — see app/globals.css. Per DESIGN.md black is
   * the canvas (SOFTSWISS), so `ink` is the default and white bands are
   * deliberate interruptions.
   */
  tone?: "ink" | "paper";
  /** Vertical rhythm. `none` when the section paints its own padding. */
  pad?: "default" | "tight" | "none";
};

export function Section({
  tone = "ink",
  pad = "default",
  className,
  ...rest
}: SectionProps) {
  // One rhythm for the whole page. Sections must not invent their own
  // padding — inconsistent band spacing was the main structural fault.
  const padding =
    pad === "none" ? "" : pad === "tight" ? "py-14 lg:py-16" : "py-20 lg:py-28";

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
