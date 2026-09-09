import { cn } from "@/lib/cn";

/**
 * BRRR GAMES wordmark. The oversized `B` leading a heavier `RRR`, with a
 * letter-spaced GAMES sitting under the right edge, mirrors the supplied mark.
 *
 * This is a type-set stand-in. To use the real artwork instead, drop it at
 * `public/logo.svg` and swap the inner markup for
 * `<Image src="/logo.svg" alt="BRRR Games" width={132} height={40} />`.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn("flex select-none items-end gap-2 leading-none", className)}
    >
      <span className="flex flex-col items-end leading-none">
        <span
          className="font-extrabold tracking-[-0.04em] text-foreground"
          style={{
            fontFamily: "var(--font-display-face), sans-serif",
            fontSize: "1.6rem",
            lineHeight: 0.82,
          }}
        >
          <span style={{ fontSize: "1.35em" }}>B</span>RRR
        </span>
        <span
          className="text-foreground/70"
          style={{
            fontFamily: "var(--font-body-face), sans-serif",
            fontSize: "0.5rem",
            letterSpacing: "0.44em",
            marginRight: "-0.44em",
            marginTop: "0.18rem",
          }}
        >
          GAMES
        </span>
      </span>
    </span>
  );
}
