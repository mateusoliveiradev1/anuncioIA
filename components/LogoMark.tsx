"use client";

import { cn } from "@/lib/utils";
import { useId } from "react";

type LogoMarkProps = {
  className?: string;
  size?: number;
};

/**
 * Selo editorial: moldura pesada, “A” serifado, barra verde de vitrine (marketplace).
 * Sem gradientes nem ícone genérico de app de IA.
 */
export function LogoMark({ className, size = 48 }: LogoMarkProps) {
  const uid = useId().replace(/:/g, "");

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        fill="var(--color-surface)"
        stroke="var(--color-heavy)"
        strokeWidth="4"
      />
      <path
        d="M18 46 L32 16 L46 46"
        stroke="var(--color-heavy)"
        strokeWidth="4.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
        fill="none"
      />
      <rect
        x="20"
        y="34"
        width="24"
        height="5"
        fill={`var(--color-accent)`}
        id={`bar-${uid}`}
      />
      <text
        x="46"
        y="56"
        fontFamily="var(--font-outfit), system-ui, sans-serif"
        fontSize="11"
        fontWeight="800"
        fill={`var(--color-accent)`}
        letterSpacing="0.06em"
      >
        IA
      </text>
      <circle cx="50" cy="12" r="3" fill="var(--color-heavy)" />
      <path
        d="M50 9.5v5M47.5 12h5"
        stroke="var(--color-ink)"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
  );
}
