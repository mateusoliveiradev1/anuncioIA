"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";
import Link from "next/link";

type ButtonProps = {
  href?: string;
  external?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
  className?: string;
  testId?: string;
} & Omit<HTMLMotionProps<"button">, "children">;

const variants = {
  primary:
    "bg-accent text-white font-bold border-2 border-heavy shadow-[4px_4px_0_0_var(--color-heavy)] hover:bg-accent-dim hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_0_var(--color-heavy)]",
  secondary:
    "bg-surface text-cream border-2 border-heavy shadow-[4px_4px_0_0_var(--color-heavy)] hover:bg-surface-2",
  ghost: "text-cream border-2 border-transparent hover:border-line",
};

export function Button({
  href,
  external,
  variant = "primary",
  children,
  className,
  testId,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-ui)] px-7 py-3.5 text-sm font-semibold transition-all duration-200",
    variants[variant],
    className
  );

  if (href) {
    return (
      <motion.div whileTap={{ scale: 0.99 }}>
        <Link
          href={href}
          className={classes}
          data-testid={testId}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      className={classes}
      data-testid={testId}
      whileTap={{ scale: 0.99 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
