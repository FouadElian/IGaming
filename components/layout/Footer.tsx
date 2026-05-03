import Link from "next/link";
import {
  contactEmail,
  footerMenuLinks,
  legalHref,
  legalLinks,
  productHref,
  products,
  SITE_NAME,
  solutionHref,
  socialLinks,
  solutions,
} from "@/lib/navigation";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-3a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm6.5.75a1.75 1.75 0 1 1-3.5 0 1.75 1.75 0 0 1 3.5 0Z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V9.1c0-.9.25-1.5 1.6-1.5H17V4.7c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.6H7v3.2h2.9V22h3.6Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.5 8.7h-3V21h3V8.7ZM5 7.4c1 0 1.8-.8 1.8-1.8S6 3.8 5 3.8 3.2 4.6 3.2 5.6 4 7.4 5 7.4Zm15 8.3v4h-3v-3.7c0-.9-.4-1.5-1.3-1.5-.7 0-1.1.5-1.3 1-.1.2-.1.5-.1.8V21h-3s0-6.5 0-7.2h3v1c.4-.7 1.1-1.2 2.6-1.2 1.9 0 3.3 1.2 3.3 3.9Z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M21.6 7.2s-.2-1.4-.8-2c-.8-.8-1.7-.8-2.1-.9C16 4 12 4 12 4s-4 0-6.7.3c-.4 0-1.3.1-2.1.9-.6.6-.8 2-.8 2S2 8.9 2 10.6v1.7c0 1.7.2 3.4.2 3.4s.2 1.4.8 2c.8.8 1.9.8 2.4.9 1.8.2 7.6.3 7.6.3s4 0 6.7-.3c.4 0 1.3-.1 2.1-.9.6-.6.8-2 .8-2s.2-1.7.2-3.4v-1.7c0-1.7-.2-3.4-.2-3.4ZM10 14.5v-6l5 3-5 3Z" />
    </svg>
  );
}

const iconMap = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
} as const;

export function Footer() {
  const year = new Date().getFullYear();
  const email = contactEmail();

  return (
    <footer className="mt-auto border-t border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_repeat(4,minmax(0,1fr))]">
          <div className="flex flex-col gap-8">
            <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-deep text-sm font-bold text-white">
                {SITE_NAME.slice(0, 1)}
              </span>
              {SITE_NAME}
            </Link>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-muted">
                Follow us
              </p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {socialLinks.map((s) => {
                  const Icon = iconMap[s.icon];
                  return (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-background/60 text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                        aria-label={s.label}
                      >
                        <Icon className="size-5" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-muted">
                Contact us
              </p>
              <a
                href={`mailto:${email}`}
                className="mt-2 inline-block text-foreground underline-offset-4 hover:underline"
              >
                {email}
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Products</p>
            <ul className="mt-4 flex flex-col gap-2">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={productHref(p.slug)}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Solutions</p>
            <ul className="mt-4 flex flex-col gap-2">
              {solutions.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={solutionHref(s.slug)}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Menu</p>
            <ul className="mt-4 flex flex-col gap-2">
              {footerMenuLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Info</p>
            <ul className="mt-4 flex flex-col gap-2">
              {legalLinks.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={legalHref(item.slug)}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-8 text-center text-sm text-muted sm:text-left">
          <p>
            This website is owned and operated by{" "}
            <span className="text-foreground">{SITE_NAME}</span>.
          </p>
          <p>
            © {year} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
