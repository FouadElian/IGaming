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
      ? "max-w-[88rem]"
      : size === "narrow"
        ? "max-w-4xl"
        : "max-w-7xl";
  return (
    <div
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", max, className)}
      {...rest}
    />
  );
}
