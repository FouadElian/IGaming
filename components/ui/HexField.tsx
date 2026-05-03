import { cn } from "@/lib/cn";

type HexFieldProps = {
  className?: string;
  density?: "low" | "medium" | "high";
};

const HEX_PATH =
  "M30 0 L60 17.32 L60 51.96 L30 69.28 L0 51.96 L0 17.32 Z";

export function HexField({ className, density = "medium" }: HexFieldProps) {
  const cellWidth = density === "high" ? 60 : density === "low" ? 100 : 80;
  const cellHeight = cellWidth * 0.866 * 2;

  return (
    <svg
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      aria-hidden
    >
      <defs>
        <pattern
          id="hex-pattern"
          width={cellWidth * 1.5}
          height={cellHeight}
          patternUnits="userSpaceOnUse"
          patternTransform="translate(0,0)"
        >
          <path
            d={HEX_PATH}
            fill="none"
            stroke="rgba(168, 92, 247, 0.16)"
            strokeWidth="0.7"
            transform={`scale(${cellWidth / 60})`}
          />
          <path
            d={HEX_PATH}
            fill="none"
            stroke="rgba(34, 211, 238, 0.10)"
            strokeWidth="0.7"
            transform={`translate(${cellWidth * 0.75}, ${cellHeight / 2}) scale(${cellWidth / 60})`}
          />
        </pattern>
        <radialGradient id="hex-fade" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="black" stopOpacity="1" />
          <stop offset="100%" stopColor="black" stopOpacity="0" />
        </radialGradient>
        <mask id="hex-mask">
          <rect width="100%" height="100%" fill="url(#hex-fade)" />
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill="url(#hex-pattern)"
        mask="url(#hex-mask)"
      />
    </svg>
  );
}
