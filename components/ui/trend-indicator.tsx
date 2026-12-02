import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Trend } from "@/types/dashboard";

export function TrendIndicator({ value, direction, label }: Trend) {
  const isUp = direction === "up";
  const Icon = isUp ? ArrowUp : ArrowDown;

  return (
    <p className="flex items-center gap-1.5 body-regular text-text-secondary-500">
      <span className={cn("inline-flex items-center gap-1", isUp ? "text-success-600" : "text-danger-600")}>
        <Icon className="size-4" aria-hidden />
        <span className="sr-only">{isUp ? "Up" : "Down"}</span>
        {value}%
      </span>
      {label}
    </p>
  );
}
