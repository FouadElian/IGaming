import { cn } from "@/lib/cn";

/**
 * The `+` pinned bottom-left of every SOFTSWISS card — the most repeated
 * detail on their page and the connective tissue between otherwise unrelated
 * card types. Rotates 45° when its card is open or hovered.
 */
export function PlusMark({
  className,
  open = false,
}: {
  className?: string;
  open?: boolean;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "block h-4 w-4 shrink-0 transition-transform duration-200",
        open && "rotate-45",
        className,
      )}
    >
      <svg viewBox="0 0 16 16" fill="none" className="h-full w-full">
        <path
          d="M8 1v14M1 8h14"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
