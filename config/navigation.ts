import {
  Briefcase,
  CalendarDays,
  CreditCard,
  FolderClosed,
  HandCoins,
  Inbox,
  LayoutDashboard,
  NotebookPen,
  Plug,
  ReceiptText,
  Settings,
  User,
  Users,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const navSections: NavSection[] = [
  {
    title: "Main",
    items: [
      { label: "Dashboard", href: "/", icon: LayoutDashboard },
      { label: "Inbox", href: "/inbox", icon: Inbox },
      { label: "Leads", href: "/leads", icon: Plug },
      { label: "Clients", href: "/clients", icon: Users },
      { label: "Projects", href: "/projects", icon: FolderClosed },
      { label: "Tasks", href: "/tasks", icon: NotebookPen },
      { label: "Calendar", href: "/calendar", icon: CalendarDays },
    ],
  },
  {
    title: "Works",
    items: [
      { label: "Portfolio", href: "/portfolio", icon: Briefcase },
      { label: "Invoices", href: "/invoices", icon: ReceiptText },
      { label: "Payment", href: "/payment", icon: HandCoins },
      { label: "Billing", href: "/billing", icon: CreditCard },
    ],
  },
  {
    title: "Administration",
    items: [
      { label: "Team", href: "/team", icon: UsersRound },
      { label: "Settings", href: "/settings", icon: Settings },
      { label: "Profile", href: "/profile", icon: User },
    ],
  },
];

export const navItems: NavItem[] = navSections.flatMap((section) => section.items);

/** Finds the nav item for a top-level route segment, e.g. "leads". */
export function getNavItemBySlug(slug: string): NavItem | undefined {
  return navItems.find((item) => item.href === `/${slug}`);
}

