import { copy } from "@/lib/content/copy";
import { cn } from "@/lib/utils";

type UrgencyStripProps = {
  className?: string;
  /** home = barra completa; compact = uma linha para formulário */
  variant?: "full" | "compact";
};

export function UrgencyStrip({ className, variant = "full" }: UrgencyStripProps) {
  const { urgency } = copy;
  const filled =
    ((urgency.slotsTotal - urgency.slotsRemaining) / urgency.slotsTotal) * 100;

  if (variant === "compact") {
    return (
      <p
        className={cn(
          "text-xs font-semibold leading-relaxed text-muted",
          className
        )}
        data-testid="urgency-compact"
      >
        <span className="text-accent">{urgency.listCount}</span> {urgency.listLabel}
        {" · "}
        Restam{" "}
        <span className="text-accent">{urgency.slotsRemaining}</span>{" "}
        {urgency.slotsLabel}
      </p>
    );
  }

  return (
    <div
      className={cn("space-y-3", className)}
      data-testid="urgency-strip"
      role="status"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <p className="font-semibold">
          <span className="text-accent">{urgency.listCount}</span>{" "}
          <span className="text-muted">{urgency.listLabel}</span>
        </p>
        <p className="font-bold text-accent">
          Restam {urgency.slotsRemaining} de {urgency.slotsTotal}{" "}
          <span className="font-semibold text-muted">{urgency.slotsLabel}</span>
        </p>
      </div>
      <div
        className="h-2 w-full border-2 border-heavy bg-surface-2"
        aria-hidden
      >
        <div
          className="h-full bg-accent transition-[width] duration-500"
          style={{ width: `${filled}%` }}
        />
      </div>
    </div>
  );
}
