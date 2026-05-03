"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export type DropdownItem = { label: string; href: string };

type NavDropdownProps = {
  label: string;
  items: DropdownItem[];
  align?: "left" | "right";
};

export function NavDropdown({
  label,
  items,
  align = "left",
}: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const id = useId();

  const clearTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    clearTimer();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  const openNow = () => {
    clearTimer();
    setOpen(true);
  };

  useEffect(() => () => clearTimer(), []);

  return (
    <div
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground/90 transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={`${id}-panel`}
        onFocus={openNow}
        onBlur={() => scheduleClose()}
      >
        {label}
        <ChevronDown
          className={`size-4 opacity-70 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={`${id}-panel`}
            role="menu"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute top-full z-50 mt-2 min-w-[220px] rounded-xl border border-border bg-surface/95 p-2 shadow-xl shadow-black/40 backdrop-blur-md ${align === "right" ? "right-0" : "left-0"}`}
            onMouseEnter={openNow}
            onMouseLeave={scheduleClose}
          >
            <ul className="flex flex-col gap-0.5">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    role="menuitem"
                    className="block rounded-lg px-3 py-2 text-sm text-foreground/85 transition-colors hover:bg-foreground/8 hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function MobileAccordionSection({
  title,
  items,
  onNavigate,
}: {
  title: string;
  items: DropdownItem[];
  onNavigate?: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  const toggle = useCallback(() => setExpanded((v) => !v), []);

  return (
    <div className="border-b border-border py-1">
      <button
        type="button"
        onClick={toggle}
        className="flex w-full items-center justify-between py-3 text-left text-base font-medium text-foreground"
      >
        {title}
        <ChevronDown
          className={`size-5 opacity-70 transition-transform ${expanded ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ul className="flex flex-col gap-1 pb-3 pl-1">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-lg py-2 text-sm text-muted hover:text-foreground"
                    onClick={onNavigate}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
