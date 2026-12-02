"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navSections, type NavItem } from "@/config/navigation";
import { cn } from "@/lib/cn";
import { Logo } from "./logo";
import { SearchInput } from "./search-input";
import { useSidebar } from "./sidebar-context";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function SidebarLink({ item, active, onNavigate }: { item: NavItem; active: boolean; onNavigate: () => void }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-xl border px-4 py-2.5 body-medium transition-colors",
        active
          ? "border-stroke-300 bg-white text-text-primary-500 shadow-xs"
          : "border-transparent text-text-secondary-600 hover:bg-white hover:text-text-primary-500",
      )}
    >
      <Icon className="size-5 shrink-0" aria-hidden />
      {item.label}
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const { mobileOpen, desktopCollapsed, closeMobile } = useSidebar();

  return (
    <>
      {/* Mobile backdrop */}
      <div
        aria-hidden
        onClick={closeMobile}
        className={cn(
          "fixed inset-0 z-30 bg-text-primary-900/40 transition-opacity lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <aside
        id="app-sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-(--sidebar-width) flex-col bg-stroke-50 transition-transform duration-300",
          "max-lg:border-r max-lg:border-stroke-300",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          desktopCollapsed ? "lg:-translate-x-full" : "lg:translate-x-0",
        )}
      >
        <div className="flex h-(--topbar-height) shrink-0 items-center border-b border-stroke-300 px-4">
          <Logo />
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5">
          <SearchInput />

          <nav aria-label="Main" className="mt-6 space-y-6">
            {navSections.map((section) => (
              <div key={section.title}>
                <p className="mb-2 px-1 body-medium tracking-wide text-text-primary-500 uppercase">
                  {section.title}
                </p>
                <ul className="space-y-1">
                  {section.items.map((item) => (
                    <li key={item.href}>
                      <SidebarLink item={item} active={isActive(pathname, item.href)} onNavigate={closeMobile} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
