"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useSidebar } from "./sidebar-context";

/** Main column — makes room for the sidebar on desktop. */
export function SidebarInset({ children }: { children: ReactNode }) {
  const { desktopCollapsed } = useSidebar();
  return (
    <div
      className={cn(
        "flex min-h-screen flex-col transition-[padding] duration-300",
        desktopCollapsed ? "lg:pl-0" : "lg:pl-(--sidebar-width)",
      )}
    >
      {children}
    </div>
  );
}
