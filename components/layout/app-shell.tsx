import type { ReactNode } from "react";
import { currentUser } from "@/data/dashboard";
import { Sidebar } from "./sidebar";
import { SidebarProvider } from "./sidebar-context";
import { SidebarInset } from "./sidebar-inset";
import { Topbar } from "./topbar";

/** Sidebar + topbar frame shared by every page in the (dashboard) route group. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-stroke-50 [--sidebar-width:16.5rem] [--topbar-height:4.5rem]">
        <Sidebar />
        <SidebarInset>
          <div className="flex flex-1 flex-col bg-white lg:border-l lg:border-stroke-300">
            <Topbar user={currentUser} />
            <main className="flex-1 p-4 md:p-6">{children}</main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
