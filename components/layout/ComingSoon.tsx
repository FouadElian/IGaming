import Link from "next/link";

/**
 * Holding screen for every route outside the homepage and the games
 * catalogue. Deliberately bare — no hero band, no filler sections, nothing
 * to read as finished content. Just the notice and a way back.
 */
export function ComingSoon() {
  return (
    <section
      data-tone="ink"
      className="flex min-h-svh flex-col items-center justify-center bg-ink px-6 text-center text-white"
    >
      <p className="wide-xl">Coming soon</p>
      <Link
        href="/"
        className="label-caps mt-8 text-muted transition-colors duration-200 hover:text-accent"
      >
        Back to home
      </Link>
    </section>
  );
}
