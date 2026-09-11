import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import {
  contactEmail,
  gamesNav,
  legalHref,
  legalLinks,
  mainNav,
} from "@/lib/navigation";

export function Footer() {
  return (
    <footer data-tone="ink" className="bg-ink text-white">
      <Container className="py-16 lg:py-20">
        <Link href="/" aria-label="BRRR Games — home" className="text-white">
          <Logo />
        </Link>

        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-3">
          <FooterColumn title="Games" links={gamesNav} />
          <FooterColumn
            title="Company"
            links={mainNav.filter((l) => l.href !== "/")}
          />
          <FooterColumn
            title="Legal"
            links={legalLinks.map((l) => ({
              label: l.label,
              href: legalHref(l.slug),
            }))}
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-rule pt-10 lg:grid-cols-2">
          <p className="max-w-[62ch] text-[0.8125rem] leading-relaxed text-white/45">
            BRRR Games supplies slots, scratchcards and instant-win titles to
            licensed operators only. Software is not offered to players
            directly. Operators must hold the licences required in every market
            they serve. 18+. Play responsibly.
          </p>
          <div className="flex flex-col gap-4 lg:items-end">
            <a
              href={`mailto:${contactEmail()}`}
              className="text-[0.9375rem] text-white/70 hover:text-accent"
            >
              {contactEmail()}
            </a>
            <ul className="flex flex-wrap gap-2">
              {["18+", "Responsible gaming", "GLI tested", "ISO 27001"].map(
                (seal) => (
                  <li
                    key={seal}
                    className="rounded-card border border-rule px-3 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-white/50"
                  >
                    {seal}
                  </li>
                ),
              )}
            </ul>
            <p className="text-[0.8125rem] text-white/40">
              © {new Date().getFullYear()} BRRR Games. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="wide-md">{title}</p>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link
              href={l.href}
              className="text-[0.9375rem] text-white/55 transition-colors duration-200 hover:text-accent"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
