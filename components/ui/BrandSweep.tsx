import { cn } from "@/lib/cn";

type BrandSweepProps = {
  className?: string;
  /**
   * `hero` clips an angular composition to a diagonal panel that cuts into the
   * black canvas — the signature page-top treatment. `panel` is a soft
   * full-bleed wash used behind the closing CTA.
   */
  variant?: "hero" | "panel";
};

/**
 * Overlapping angular planes on the brand ramp, echoing the wordmark's
 * geometric shapes. Drawn as SVG so the plane edges stay crisp while the
 * bloom behind them stays soft.
 */
export function BrandSweep({ className, variant = "hero" }: BrandSweepProps) {
  if (variant === "panel") {
    return (
      <div
        className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
        aria-hidden
      >
        <Planes className="absolute inset-0 size-full" seed="panel" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <div className="absolute inset-y-0 right-0 w-[78%] [clip-path:polygon(38%_0,100%_0,100%_100%,0_100%)]">
        <Planes className="absolute inset-0 size-full" seed="hero" />
      </div>
      {/* Keeps the headline column readable where the panel encroaches. */}
      <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-black via-black/80 to-transparent" />
    </div>
  );
}

function Planes({ className, seed }: { className?: string; seed: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id={`${seed}-p1`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--brand-1)" />
          <stop offset="100%" stopColor="var(--brand-2)" />
        </linearGradient>
        <linearGradient id={`${seed}-p2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--brand-2)" />
          <stop offset="100%" stopColor="var(--brand-3)" />
        </linearGradient>
        <linearGradient id={`${seed}-p3`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--brand-3)" />
          <stop offset="100%" stopColor="var(--brand-1)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${seed}-edge`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="45%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${seed}-bloom`} cx="56%" cy="34%" r="56%">
          <stop offset="0%" stopColor="var(--brand-2)" stopOpacity="0.95" />
          <stop offset="55%" stopColor="var(--brand-1)" stopOpacity="0.65" />
          <stop offset="100%" stopColor="var(--brand-1)" stopOpacity="0" />
        </radialGradient>
        <filter id={`${seed}-soft`} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="34" />
        </filter>
      </defs>

      <rect width="800" height="600" fill="#07030f" />
      <rect width="800" height="600" fill={`url(#${seed}-bloom)`} />

      {/* Back plane, softened so it reads as depth rather than a shape. */}
      <polygon
        points="300,500 560,230 840,390 640,640"
        fill={`url(#${seed}-p1)`}
        opacity="0.7"
        filter={`url(#${seed}-soft)`}
      />

      {/* Mid plane — the main angular face. */}
      <polygon points="380,440 650,175 845,300 590,560" fill={`url(#${seed}-p2)`} opacity="0.62" />
      <polyline
        points="380,440 650,175"
        fill="none"
        stroke={`url(#${seed}-edge)`}
        strokeWidth="2"
      />

      {/* Front accent shard, the counterpart to the mark's orange quad. */}
      <polygon points="530,290 720,135 800,190 625,360" fill={`url(#${seed}-p3)`} opacity="0.8" />
      <polyline
        points="530,290 720,135"
        fill="none"
        stroke={`url(#${seed}-edge)`}
        strokeWidth="1.5"
        opacity="0.9"
      />

      {/* Falloff into the black canvas at the panel's lower-left. */}
      <linearGradient id={`${seed}-fade`} x1="0.1" y1="1" x2="0.72" y2="0.1">
        <stop offset="0%" stopColor="#000" stopOpacity="0.96" />
        <stop offset="55%" stopColor="#000" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#000" stopOpacity="0" />
      </linearGradient>
      <rect width="800" height="600" fill={`url(#${seed}-fade)`} />
    </svg>
  );
}
