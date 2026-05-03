"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import {
  company,
  companyHref,
  partnerHref,
  partnersNav,
  productHref,
  products,
  SITE_NAME,
  solutionHref,
  solutions,
} from "@/lib/navigation";
import {
  MobileAccordionSection,
  NavDropdown,
} from "@/components/layout/NavDropdown";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const productItems = products.map((p) => ({
    label: p.label,
    href: productHref(p.slug),
  }));
  const solutionItems = solutions.map((s) => ({
    label: s.label,
    href: solutionHref(s.slug),
  }));
  const partnerItems = partnersNav.map((p) => ({
    label: p.label,
    href: partnerHref(p.slug),
  }));
  const companyItems = company.map((c) => ({
    label: c.label,
    href: companyHref(c.slug),
  }));

  const closeMobile = () => setMobileOpen(false);

  return (
    <motion.header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-300 ${
        scrolled
          ? "border-border bg-background/75 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
      initial={false}
      animate={{
        boxShadow: scrolled ? "0 8px 30px rgba(0,0,0,0.35)" : "none",
      }}
      transition={{ duration: 0.25 }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-lg font-semibold tracking-tight text-foreground"
        >
          <span className="inline-flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-deep text-sm font-bold text-white shadow-inner shadow-white/10">
            {SITE_NAME.slice(0, 1)}
          </span>
          <span className="hidden sm:inline">{SITE_NAME}</span>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary"
        >
          <NavDropdown label="Products" items={productItems} />
          <NavDropdown label="Solutions" items={solutionItems} />
          <NavDropdown label="Partners" items={partnerItems} />
          <NavDropdown label="Company" items={companyItems} align="right" />
          <Link
            href="/demo"
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground/90 transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            Demo
          </Link>
          <Link
            href="/contact"
            className="ml-1 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-colors hover:bg-accent-hover"
          >
            Contact Us
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-foreground lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          <span className="sr-only">Toggle menu</span>
        </button>
      </div>

      {mobileOpen ? (
        <motion.div
          id="mobile-nav"
          className="fixed inset-0 top-16 z-40 bg-background/98 backdrop-blur-lg lg:hidden"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 16 }}
          transition={{ duration: 0.2 }}
        >
          <div className="mx-auto max-h-[calc(100vh-4rem)] max-w-7xl overflow-y-auto px-4 pb-10 pt-2">
            <MobileAccordionSection
              title="Products"
              items={productItems}
              onNavigate={closeMobile}
            />
            <MobileAccordionSection
              title="Solutions"
              items={solutionItems}
              onNavigate={closeMobile}
            />
            <MobileAccordionSection
              title="Partners"
              items={partnerItems}
              onNavigate={closeMobile}
            />
            <MobileAccordionSection
              title="Company"
              items={companyItems}
              onNavigate={closeMobile}
            />
            <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
              <Link
                href="/demo"
                className="rounded-lg px-2 py-3 text-base font-medium"
                onClick={closeMobile}
              >
                Demo
              </Link>
              <Link
                href="/contact"
                className="rounded-full bg-accent px-4 py-3 text-center text-base font-semibold text-white"
                onClick={closeMobile}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>
      ) : null}
    </motion.header>
  );
}
