"use client";

import { PanelLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSidebar } from "./sidebar-context";

export function SidebarToggle() {
  const { toggle, mobileOpen, desktopCollapsed } = useSidebar();
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-controls="app-sidebar"
      aria-expanded={mobileOpen || !desktopCollapsed}
      aria-label="Toggle sidebar"
    >
      <PanelLeft className="size-6" aria-hidden />
    </Button>
  );
}
