"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { NavDropdown } from "@/components/layout/NavDropdown";
import { gamesNav, mainNav } from "@/lib/navigation";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (menuOpen) setMenuOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isHome = pathname === "/";

  // The bar never goes transparent: the homepage hero is a light illustration
  // and white nav over that sky is unreadable.
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink">
      <Container size="wide">
        <div className="flex h-[76px] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="BRRR Games — home"
            className="text-white transition-colors duration-200 hover:text-accent"
          >
            <Logo />
          </Link>

          <nav className="hidden items-center gap-6 xl:flex">
            <Link
              href="/"
              className={cn(
                "label-caps py-2 transition-colors duration-200",
                isHome ? "text-accent" : "text-white/85 hover:text-white",
              )}
            >
              Home
            </Link>
            <NavDropdown
              label="Games"
              items={gamesNav}
              active={pathname.startsWith("/games")}
            />
            {mainNav
              .filter((item) => item.href !== "/")
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "label-caps py-2 transition-colors duration-200",
                    pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(item.href))
                      ? "text-accent"
                      : "text-white/85 hover:text-white",
                  )}
                >
                  {item.label}
                </Link>
              ))}
          </nav>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-card p-2 text-white xl:hidden"
          >
            {menuOpen ? (
              <X className="size-6" />
            ) : (
              <Menu className="size-6" />
            )}
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <div className="h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/12 bg-ink xl:hidden">
          <Container size="wide" className="py-8">
            <MobileLink href="/" label="Home" />
            <div className="border-b border-white/12 py-6">
              <p className="label-caps text-accent">Games</p>
              <ul className="mt-4 space-y-3">
                {gamesNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block text-lg text-white/80 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {mainNav
              .filter((item) => item.href !== "/")
              .map((item) => (
                <MobileLink
                  key={item.href}
                  href={item.href}
                  label={item.label}
                />
              ))}
          </Container>
        </div>
      ) : null}
    </header>
  );
}

function MobileLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="block border-b border-white/12 py-5 text-lg text-white/80 hover:text-white"
    >
      {label}
    </Link>
  );
}
