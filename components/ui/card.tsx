import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Card({ className, ...props }: ComponentPropsWithoutRef<"section">) {
  return (
    <section
      className={cn("rounded-2xl border border-stroke-300 bg-white", className)}
      {...props}
    />
  );
}

interface CardHeaderProps {
  title: ReactNode;
  /** Right-aligned slot: a select, a button, a link... */
  action?: ReactNode;
  className?: string;
}

export function CardHeader({ title, action, className }: CardHeaderProps) {
  return (
    <header className={cn("flex items-center justify-between gap-4", className)}>
      <h2 className="heading-6-medium text-text-primary-500">{title}</h2>
      {action}
    </header>
  );
}
