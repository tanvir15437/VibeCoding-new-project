import type { ReactNode } from "react";

interface LegendItemProps {
  color: string;
  children: ReactNode;
}

export function LegendItem({ color, children }: LegendItemProps) {
  return (
    <li className="inline-flex items-center gap-2 rounded-lg border border-stroke-300 px-3 py-1.5 body-small-medium text-text-primary-500">
      <span className="size-2.5 rounded-full" style={{ backgroundColor: color }} aria-hidden />
      {children}
    </li>
  );
}
