import { cn } from "@/lib/cn";

type AuroraProps = {
  className?: string;
  variant?: "violet" | "duo" | "cyan";
};

export function Aurora({ className, variant = "duo" }: AuroraProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      aria-hidden
    >
      <div
        className="absolute -left-32 top-[-10%] size-[42rem] rounded-full opacity-60 blur-3xl animate-pulse-glow"
        style={{
          background:
            variant === "cyan"
              ? "radial-gradient(circle at center, rgba(34,211,238,0.55), transparent 65%)"
              : "radial-gradient(circle at center, rgba(168,92,247,0.55), transparent 65%)",
        }}
      />
      {variant !== "violet" ? (
        <div
          className="absolute right-[-10rem] top-[20%] size-[36rem] rounded-full opacity-50 blur-3xl animate-pulse-glow"
          style={{
            animationDelay: "2s",
            background:
              "radial-gradient(circle at center, rgba(34,211,238,0.45), transparent 65%)",
          }}
        />
      ) : null}
      <div
        className="absolute bottom-[-12rem] left-1/3 size-[40rem] rounded-full opacity-40 blur-3xl animate-pulse-glow"
        style={{
          animationDelay: "4s",
          background:
            "radial-gradient(circle at center, rgba(88,28,135,0.55), transparent 65%)",
        }}
      />
    </div>
  );
}
