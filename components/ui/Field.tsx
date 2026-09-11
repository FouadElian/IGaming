import { cn } from "@/lib/cn";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

/**
 * Boxed fields follow the 12px card radius. `Underline` is the SOFTSWISS
 * subscribe-bar field: no box at all, just a bottom rule.
 */
const boxed =
  "rounded-card w-full border border-rule-strong bg-transparent px-4 py-3 text-[1rem] text-foreground placeholder:text-muted focus:border-accent focus:outline-none";

export function Field({
  label,
  name,
  className,
  ...rest
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={cn("block", className)}>
      <span className="label-caps mb-2 block text-[0.6875rem] text-muted">
        {label}
      </span>
      <input name={name} id={name} className={boxed} {...rest} />
    </label>
  );
}

export function TextField({
  label,
  name,
  className,
  ...rest
}: { label: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className={cn("block", className)}>
      <span className="label-caps mb-2 block text-[0.6875rem] text-muted">
        {label}
      </span>
      <textarea name={name} id={name} className={boxed} {...rest} />
    </label>
  );
}

export function UnderlineField({
  label,
  name,
  className,
  ...rest
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={cn("block", className)}>
      <span className="sr-only">{label}</span>
      <input
        name={name}
        id={name}
        className="wide-md w-full border-0 border-b border-rule-strong bg-transparent px-0 pb-3 text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
        {...rest}
      />
    </label>
  );
}
