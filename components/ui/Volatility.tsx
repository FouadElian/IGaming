import { cn } from "@/lib/cn";

/**
 * Hacksaw rates each title with five letter-marks. Same affordance, our letter.
 */
export function Volatility({
  level,
  className,
}: {
  level: number;
  className?: string;
}) {
  return (
    <span
      className={cn("flex items-center gap-px", className)}
      aria-label={`Volatility ${level} of 5`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          aria-hidden
          className={cn(
            "text-[0.85rem] leading-none",
            i < level ? "text-current" : "opacity-25",
          )}
          style={{ fontFamily: "var(--font-display-face), sans-serif" }}
        >
          B
        </span>
      ))}
    </span>
  );
}
