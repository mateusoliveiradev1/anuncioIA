import Link from "next/link";
import { LogoMark } from "@/components/LogoMark";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  markSize?: number;
  inverted?: boolean;
};

export function Logo({
  className,
  showWordmark = true,
  markSize = 48,
  inverted = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-3 shrink-0", className)}
      aria-label="AnúncioIA — início"
    >
      <LogoMark
        size={markSize}
        className="transition duration-200 group-hover:-translate-y-0.5"
      />
      {showWordmark && (
        <span
          className={cn(
            "font-display text-xl font-bold tracking-tight sm:text-2xl",
            inverted ? "text-ink" : "text-cream"
          )}
        >
          Anúncio<span className="text-accent">IA</span>
        </span>
      )}
    </Link>
  );
}
