import { cn } from "@/lib/cn";

// Leaves sit on the outside of each branch so the text column stays clear.
// y = position down the branch, tilt = angle away from vertical.
const LEAVES = [
  { y: 21, tilt: 42 },
  { y: 30, tilt: 24 },
  { y: 39, tilt: 8 },
  { y: 48, tilt: -8 },
];

/**
 * The laurel award mark the source pins to the top-right of every product card.
 * Generic on purpose — no third-party award body is referenced.
 */
export function AwardBadge({
  label = "Awards",
  year = "2026",
  className,
}: {
  label?: string;
  year?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 84 66"
      className={cn("h-14 w-[4.5rem] text-foreground/55", className)}
      aria-hidden
      role="presentation"
    >
      {[-1, 1].map((side) => {
        // Branch hugs the outer edge; leaves hang off it away from centre.
        const bx = 42 + side * 20;
        return (
          <g key={side}>
            <path
              d={`M${bx} 14 C${bx - side * 4} 26 ${bx - side * 4} 44 ${bx - side * 1} 57`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {LEAVES.map((leaf) => {
              const cx = bx + side * 5;
              return (
                <ellipse
                  key={leaf.y}
                  cx={cx}
                  cy={leaf.y}
                  rx="5.2"
                  ry="2"
                  fill="currentColor"
                  opacity="0.7"
                  transform={`rotate(${side * leaf.tilt} ${cx} ${leaf.y})`}
                />
              );
            })}
          </g>
        );
      })}

      <rect
        x="33"
        y="12"
        width="18"
        height="18"
        rx="3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <text
        x="42"
        y="25"
        textAnchor="middle"
        fill="currentColor"
        style={{ font: "500 10px var(--font-display-face), sans-serif" }}
      >
        iG
      </text>
      <text
        x="42"
        y="42"
        textAnchor="middle"
        fill="currentColor"
        style={{
          font: "400 9px var(--font-body-face), sans-serif",
          letterSpacing: "0.04em",
        }}
      >
        {year}
      </text>
      <text
        x="42"
        y="53"
        textAnchor="middle"
        fill="currentColor"
        style={{
          font: "400 6.5px var(--font-body-face), sans-serif",
          letterSpacing: "0.16em",
        }}
      >
        {label.toUpperCase()}
      </text>
    </svg>
  );
}
