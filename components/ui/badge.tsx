import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { softToneClasses } from "@/lib/tones";
import type { Tone } from "@/types/dashboard";

interface BadgeProps {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}

export function Badge({ tone = "primary", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-w-20 items-center justify-center rounded-md px-3 py-1 body-small-medium",
        softToneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
