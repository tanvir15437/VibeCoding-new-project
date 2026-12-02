"use client";

import { CalendarDays, ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import type { Period } from "@/types/dashboard";

const options: { value: Period; label: string }[] = [
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

interface PeriodSelectProps {
  value?: Period;
  defaultValue?: Period;
  onChange?: (period: Period) => void;
  /** Accessible name, e.g. "Revenue period" */
  label?: string;
  className?: string;
}

/**
 * Styled native <select> — keeps keyboard, screen-reader and mobile
 * picker support for free. Works controlled (value) or uncontrolled.
 */
export function PeriodSelect({
  value,
  defaultValue = "monthly",
  onChange,
  label = "Period",
  className,
}: PeriodSelectProps) {
  const [internal, setInternal] = useState<Period>(defaultValue);
  const current = value ?? internal;

  return (
    <div className={cn("relative inline-flex", className)}>
      <CalendarDays
        className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-text-primary-500"
        aria-hidden
      />
      <select
        aria-label={label}
        value={current}
        onChange={(event) => {
          const next = event.target.value as Period;
          setInternal(next);
          onChange?.(next);
        }}
        className={cn(
          "h-11 cursor-pointer appearance-none rounded-xl border border-stroke-400 bg-white pr-11 pl-12",
          "body-medium text-text-primary-500 transition-colors hover:bg-stroke-100",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500",
        )}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-text-primary-500"
        aria-hidden
      />
    </div>
  );
}
