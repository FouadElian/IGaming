import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

/**
 * Continuous horizontal strip. Content is rendered twice and the track is
 * translated -50%, so the loop is seamless. Hacksaw runs its operator logos
 * this way: no cards, no borders, very generous gaps.
 */
export function Marquee({
  children,
  duration = 44,
  className,
}: {
  children: ReactNode;
  duration?: number;
  className?: string;
}) {
  return (
    <div className={cn("mask-fade-x overflow-hidden", className)}>
      <div
        className="animate-marquee flex w-max items-center"
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center gap-5 pr-5">
          {children}
        </div>
        <div
          aria-hidden
          className="flex shrink-0 items-center gap-5 pr-5"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
