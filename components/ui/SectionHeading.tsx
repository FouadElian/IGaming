import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  /** Small label rendered above the title. Sentence case — never uppercase. */
  eyebrow?: string;
  title: string;
  description?: string;
  /**
   * `split` is the house pattern: an oversized left heading with a short
   * paragraph in a narrow right column. `stack` keeps them in one column.
   */
  layout?: "split" | "stack";
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  layout = "split",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const heading = (
    <>
      {eyebrow ? (
        <p className="mb-5 flex items-center gap-2.5 text-sm text-muted">
          <span className="inline-block h-px w-6 bg-accent" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className={cn("display-lg text-balance text-foreground", titleClassName)}>
        {title}
      </h2>
    </>
  );

  if (layout === "stack" || !description) {
    return (
      <Reveal className={cn("max-w-3xl", className)}>
        {heading}
        {description ? (
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted">
            {description}
          </p>
        ) : null}
      </Reveal>
    );
  }

  return (
    <Reveal
      className={cn(
        "grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-16",
        className,
      )}
    >
      <div>{heading}</div>
      <p className="max-w-md text-pretty text-base leading-relaxed text-muted lg:pt-2">
        {description}
      </p>
    </Reveal>
  );
}
