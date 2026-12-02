import type { ReactNode } from "react";

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-stroke-300 bg-stroke-100 px-1.5 font-sans caption-medium text-text-secondary-500">
      {children}
    </kbd>
  );
}
