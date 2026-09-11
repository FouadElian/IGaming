import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Fill-parent cover still. Decorative in every current use (the nearby
 * heading already names the subject), so alt stays empty.
 *
 * Every cover on the site is illustration — flat fills, thick outlines, wide
 * gradient skies — which is the worst case for WebP at the default 75: it
 * rings the outlines and bands the skies. So 90 is the default here, and the
 * whole catalogue encodes alike. `next.config.ts` has to allowlist any value
 * used, or Next silently coerces it to the nearest allowed one.
 */
export function CoverImage({
  src,
  className,
  sizes,
  position = "center",
  fit = "cover",
  priority = false,
  quality = 90,
}: {
  src: string;
  className?: string;
  sizes: string;
  position?: "center" | "left" | "top";
  fit?: "cover" | "contain";
  priority?: boolean;
  quality?: number;
}) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      priority={priority}
      quality={quality}
      className={cn(
        fit === "contain" ? "object-contain" : "object-cover",
        position === "left"
          ? "object-left"
          : position === "top"
            ? "object-top"
            : "object-center",
        className,
      )}
    />
  );
}
