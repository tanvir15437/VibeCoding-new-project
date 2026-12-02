"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

/** Must match Tailwind's `lg` breakpoint (64rem). */
const DESKTOP_QUERY = "(min-width: 64rem)";

interface SidebarState {
  /** Off-canvas drawer is open (below lg) */
  mobileOpen: boolean;
  /** Sidebar is hidden (lg and up) */
  desktopCollapsed: boolean;
  /** Toggles the drawer on mobile, collapses the sidebar on desktop */
  toggle: () => void;
  closeMobile: () => void;
}

const SidebarContext = createContext<SidebarState | null>(null);

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);

  const toggle = useCallback(() => {
    if (window.matchMedia(DESKTOP_QUERY).matches) {
      setDesktopCollapsed((collapsed) => !collapsed);
    } else {
      setMobileOpen((open) => !open);
    }
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // Close the drawer with Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const value = useMemo(
    () => ({ mobileOpen, desktopCollapsed, toggle, closeMobile }),
    [mobileOpen, desktopCollapsed, toggle, closeMobile],
  );

  return <SidebarContext value={value}>{children}</SidebarContext>;
}

export function useSidebar(): SidebarState {
  const context = useContext(SidebarContext);
  if (!context) throw new Error("useSidebar must be used inside <SidebarProvider>");
  return context;
}
