import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

/**
 * SOFTSWISS opens every section the same way: heading hard left, one short
 * paragraph in a right-hand column. It is the backbone of the page, so this
 * is the only heading primitive — Hacksaw's centered heading + centered dek
 * is retired (DESIGN.md ▸ Components).
 *
 * `voice` picks which display face speaks. `wide` is the SOFTSWISS voice
 * (Outfit, light, sentence case); `condensed` is the Hacksaw voice (Anton,
 * uppercase). The two never appear in the same block.
 */
export function SplitHeading({
  title,
  body,
  voice = "wide",
  action,
  className,
}: {
  title: ReactNode;
  body?: ReactNode;
  voice?: "wide" | "condensed";
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12",
        className,
      )}
    >
      <div className="lg:col-span-5">
        <h2 className={voice === "wide" ? "wide-xl" : "display-xl"}>{title}</h2>
        {action ? <div className="mt-8">{action}</div> : null}
      </div>
      {body ? (
        <p className="dek max-w-[46ch] text-muted lg:col-span-6 lg:col-start-7 lg:pt-3">
          {body}
        </p>
      ) : null}
    </div>
  );
}

/**
 * The accent numeral SOFTSWISS prefixes to headings (`+1 Partner Product`,
 * `800+ Partners & Clients`). Numbers are the accent's main job.
 */
export function HeadingNumber({ children }: { children: ReactNode }) {
  return <span className="text-accent-fg">{children}</span>;
}

/** Small uppercase kicker. */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("label-caps text-[0.6875rem]", className)}>{children}</p>
  );
}
