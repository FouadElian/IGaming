import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  size?: "default" | "wide" | "narrow";
};

export function Container({
  className,
  size = "default",
  ...rest
}: ContainerProps) {
  const max =
    size === "wide"
      ? "max-w-[92rem]"
      : size === "narrow"
        ? "max-w-3xl"
        : "max-w-[87.5rem]";

  return (
    <div
      className={cn("mx-auto w-full px-5 sm:px-8 lg:px-10", max, className)}
      {...rest}
    />
  );
}
