import { cn } from "@/lib/cn";

/**
 * lucide-react 1.x removed its brand glyphs, so the four social marks are
 * drawn here. Kept as simple monochrome shapes to match the hairline icon
 * buttons in the footer.
 */
export type SocialName = "instagram" | "facebook" | "linkedin" | "youtube";

const paths: Record<SocialName, React.ReactNode> = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: (
    <path
      d="M14.5 8.5h2.2V5.6h-2.4c-2.3 0-3.6 1.4-3.6 3.7v1.5H8.4v2.9h2.3V21h3v-7.3h2.3l.4-2.9h-2.7V9.6c0-.8.3-1.1.8-1.1Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <line x1="8" y1="10.5" x2="8" y2="17" />
      <circle cx="8" cy="7.2" r="1.1" fill="currentColor" stroke="none" />
      <path d="M11.6 17v-6.5M11.6 13.2c0-1.6 1-2.7 2.5-2.7s2.4 1 2.4 2.7V17" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.4 9.6l4.6 2.4-4.6 2.4V9.6Z" fill="currentColor" stroke="none" />
    </>
  ),
};

export function SocialIcon({
  name,
  className,
}: {
  name: SocialName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-4", className)}
    >
      {paths[name]}
    </svg>
  );
}
