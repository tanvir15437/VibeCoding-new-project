import { Bell } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Greeting } from "./greeting";
import { SidebarToggle } from "./sidebar-toggle";

interface TopbarProps {
  user: { firstName: string; fullName: string; avatarUrl?: string };
}

export function Topbar({ user }: TopbarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-(--topbar-height) shrink-0 items-center gap-3 border-b border-stroke-300 bg-white px-4 md:px-6">
      <SidebarToggle />
      <Greeting name={user.firstName} />

      <div className="ml-auto flex items-center gap-3">
        <Button variant="outline" size="icon" aria-label="Notifications">
          <Bell className="size-5" aria-hidden />
        </Button>
        <Avatar name={user.fullName} src={user.avatarUrl} />
      </div>
    </header>
  );
}
