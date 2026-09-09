import { cn } from "@/lib/cn";

export type GlyphShape =
  | "prism"
  | "sphere"
  | "disc"
  | "orb"
  | "cube"
  | "coin";

type ProductGlyphProps = {
  shape: GlyphShape;
  /** Namespaces the gradient ids so multiple glyphs can share a page. */
  uid: string;
  className?: string;
};

/**
 * Stand-ins for the glassy 3D product renders the source centres in each card.
 * Drawn as SVG so they inherit the brand ramp (--brand-1/2/3) and stay sharp at
 * any size. Swap for real renders when the art exists.
 */
export function ProductGlyph({ shape, uid, className }: ProductGlyphProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn("size-full", className)}
      aria-hidden
      role="presentation"
    >
      <defs>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--brand-2)" stopOpacity="0.55" />
          <stop offset="55%" stopColor="var(--brand-1)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--brand-1)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--brand-3)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="var(--brand-2)" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id={`${uid}-b`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--brand-2)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="var(--brand-1)" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={`${uid}-c`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--brand-1)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="var(--brand-2)" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={`${uid}-d`} x1="1" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="var(--brand-1)" stopOpacity="0.7" />
          <stop offset="100%" stopColor="var(--brand-3)" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id={`${uid}-spec`} cx="34%" cy="28%" r="46%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient bloom behind every shape. */}
      <circle cx="100" cy="102" r="86" fill={`url(#${uid}-halo)`} />

      {shape === "prism" ? <Prism uid={uid} /> : null}
      {shape === "sphere" ? <Sphere uid={uid} /> : null}
      {shape === "disc" ? <Disc uid={uid} /> : null}
      {shape === "orb" ? <Orb uid={uid} /> : null}
      {shape === "cube" ? <Cube uid={uid} /> : null}
      {shape === "coin" ? <Coin uid={uid} /> : null}

      {/* Contact shadow grounds the object. */}
      <ellipse
        cx="100"
        cy={shape === "coin" ? 174 : 181}
        rx={shape === "coin" ? 30 : 46}
        ry="7"
        fill="#000"
        opacity="0.5"
      />
    </svg>
  );
}

/* A tilted octahedron — four visible facets, each on its own ramp. */
function Prism({ uid }: { uid: string }) {
  return (
    <g>
      <polygon points="100,22 36,100 100,132" fill={`url(#${uid}-a)`} />
      <polygon points="100,22 100,132 164,100" fill={`url(#${uid}-b)`} />
      <polygon points="100,176 36,100 100,132" fill={`url(#${uid}-c)`} />
      <polygon points="100,176 100,132 164,100" fill={`url(#${uid}-d)`} />
      {/* Internal refraction lines. */}
      <polyline
        points="36,100 164,100"
        stroke="#fff"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
      <polyline
        points="100,22 100,176"
        stroke="#fff"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <polygon
        points="100,22 36,100 100,176 164,100"
        fill="none"
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.6"
      />
      <polygon points="100,22 36,100 100,132" fill={`url(#${uid}-spec)`} />
    </g>
  );
}

/* A panelled ball. */
function Sphere({ uid }: { uid: string }) {
  return (
    <g>
      <circle cx="100" cy="100" r="72" fill={`url(#${uid}-b)`} />
      <circle cx="100" cy="100" r="72" fill={`url(#${uid}-spec)`} />
      <polygon
        points="100,64 128,84 117,117 83,117 72,84"
        fill="#05010f"
        opacity="0.72"
      />
      <polygon points="100,28 128,45 128,84 100,64 72,84 72,45" fill="#05010f" opacity="0.3" />
      <polygon points="152,80 160,112 133,134 117,117 128,84" fill="#05010f" opacity="0.26" />
      <polygon points="48,80 72,84 83,117 67,134 40,112" fill="#05010f" opacity="0.26" />
      <circle
        cx="100"
        cy="100"
        r="72"
        fill="none"
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.4"
      />
      {/* pathLength normalisation puts this arc on the bottom rim exactly. */}
      <circle
        cx="100"
        cy="100"
        r="72"
        fill="none"
        stroke="var(--brand-3)"
        strokeOpacity="0.75"
        strokeWidth="2.5"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="24 76"
        strokeDashoffset={-13}
      />
    </g>
  );
}

/* A stacked turntable disc. */
function Disc({ uid }: { uid: string }) {
  return (
    <g>
      <ellipse cx="100" cy="128" rx="80" ry="34" fill={`url(#${uid}-c)`} />
      <ellipse cx="100" cy="118" rx="80" ry="34" fill={`url(#${uid}-b)`} />
      <ellipse
        cx="100"
        cy="118"
        rx="80"
        ry="34"
        fill="none"
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.5"
      />
      <ellipse cx="100" cy="114" rx="56" ry="23" fill="#05010f" opacity="0.45" />
      <ellipse cx="100" cy="112" rx="34" ry="14" fill={`url(#${uid}-a)`} />
      <ellipse cx="100" cy="110" rx="13" ry="5.5" fill="#05010f" opacity="0.8" />
      <ellipse cx="100" cy="118" rx="80" ry="34" fill={`url(#${uid}-spec)`} />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={100 + Math.cos((i * Math.PI) / 2 + 0.6) * 66}
          cy={116 + Math.sin((i * Math.PI) / 2 + 0.6) * 27}
          r="5"
          fill="#fff"
          opacity="0.55"
        />
      ))}
    </g>
  );
}

/* A dark orb with a lit diamond suspended inside. */
function Orb({ uid }: { uid: string }) {
  return (
    <g>
      <circle cx="100" cy="100" r="74" fill="#0a0418" />
      <circle cx="100" cy="100" r="74" fill={`url(#${uid}-d)`} opacity="0.55" />
      <circle
        cx="100"
        cy="100"
        r="74"
        fill="none"
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.4"
      />
      <polygon
        points="100,60 138,100 100,140 62,100"
        fill="none"
        stroke="var(--brand-3)"
        strokeWidth="3"
        strokeOpacity="0.95"
      />
      <polygon
        points="100,70 129,100 100,130 71,100"
        fill="var(--brand-3)"
        opacity="0.16"
      />
      <circle cx="100" cy="100" r="74" fill={`url(#${uid}-spec)`} />
    </g>
  );
}

/* An isometric cube. */
function Cube({ uid }: { uid: string }) {
  return (
    <g>
      <polygon points="100,30 164,66 100,102 36,66" fill={`url(#${uid}-a)`} />
      <polygon points="36,66 100,102 100,172 36,136" fill={`url(#${uid}-c)`} />
      <polygon points="164,66 164,136 100,172 100,102" fill={`url(#${uid}-b)`} />
      <polygon
        points="100,30 164,66 164,136 100,172 36,136 36,66"
        fill="none"
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.5"
      />
      <polygon points="100,30 164,66 100,102 36,66" fill={`url(#${uid}-spec)`} />
    </g>
  );
}

/* A coin standing upright on its edge. */
function Coin({ uid }: { uid: string }) {
  return (
    <g>
      {/* Edge thickness, offset behind the face. */}
      <ellipse cx="86" cy="100" rx="30" ry="70" fill={`url(#${uid}-c)`} />
      <rect x="86" y="30" width="14" height="140" fill={`url(#${uid}-c)`} />
      <ellipse cx="100" cy="100" rx="30" ry="70" fill={`url(#${uid}-b)`} />
      <ellipse
        cx="100"
        cy="100"
        rx="30"
        ry="70"
        fill="none"
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.6"
      />
      <ellipse
        cx="100"
        cy="100"
        rx="20"
        ry="54"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.3"
        strokeWidth="1.2"
      />
      <polygon
        points="100,72 116,100 100,128 84,100"
        fill="var(--brand-3)"
        opacity="0.55"
      />
      <ellipse cx="100" cy="100" rx="30" ry="70" fill={`url(#${uid}-spec)`} />
    </g>
  );
}
