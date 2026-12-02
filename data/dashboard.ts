/**
 * Mock data for the dashboard. Replace with API calls later —
 * the shapes are defined in types/dashboard.ts.
 */
import { ChartColumnIncreasing, FileText, FolderOpen, Rocket, UserRound } from "lucide-react";
import type { LeadSource, ProjectStatusItem, RevenuePoint, StatItem, Task } from "@/types/dashboard";

export const currentUser = {
  firstName: "Tarikul",
  fullName: "Tarikul Islam",
  avatarUrl: undefined as string | undefined,
};

export const stats: StatItem[] = [
  {
    id: "leads",
    label: "Total Leads",
    value: 180,
    icon: Rocket,
    tone: "accent",
    trend: { value: 18, direction: "down", label: "vs last month" },
  },
  {
    id: "clients",
    label: "Total Clients",
    value: 180,
    icon: UserRound,
    tone: "warning",
    trend: { value: 18, direction: "up", label: "vs last month" },
  },
  {
    id: "projects",
    label: "Active Projects",
    value: 20,
    icon: FolderOpen,
    tone: "primary",
    link: { label: "5 nearest deadline", href: "/projects" },
  },
  {
    id: "revenue",
    label: "Total Revenue",
    value: 1800000,
    icon: ChartColumnIncreasing,
    tone: "info",
    trend: { value: 9, direction: "up", label: "vs last month" },
  },
  {
    id: "invoices",
    label: "Pending Invoices",
    value: 180,
    icon: FileText,
    tone: "gold",
    trend: { value: 25, direction: "up", label: "vs last month" },
  },
];

export const revenueByMonth: RevenuePoint[] = [
  { month: "Jan", revenue: 6 },
  { month: "Feb", revenue: 10 },
  { month: "Mar", revenue: 15 },
  { month: "Apr", revenue: 14 },
  { month: "May", revenue: 21 },
  { month: "Jun", revenue: 30 },
  { month: "Jul", revenue: 16 },
  { month: "Aug", revenue: 25 },
  { month: "Sep", revenue: 27 },
  { month: "Oct", revenue: 33 },
  { month: "Nov", revenue: 22 },
  { month: "Dec", revenue: 13 },
];

export const projectStatus: ProjectStatusItem[] = [
  { status: "In Progress", count: 21 },
  { status: "Planning", count: 13 },
  { status: "On Hold", count: 9 },
  { status: "In Review", count: 4 },
  { status: "Completed", count: 9 },
];

export const leadSources: LeadSource[] = [
  { source: "Facebook Leads", count: 500, color: "var(--color-chart-1)" },
  { source: "Whatsapp Lead", count: 200, color: "var(--color-chart-2)" },
  { source: "Instagram Lead", count: 50, color: "var(--color-chart-3)" },
  { source: "Website Lead", count: 20, color: "var(--color-chart-4)" },
];

export const myTasks: Task[] = [
  {
    id: "t1",
    title: "Design home page for AdsFixter LLC",
    project: "Our project",
    due: "Due in 2 h",
    priority: "high",
    href: "/tasks",
  },
  {
    id: "t2",
    title: "Design Puralli Website",
    project: "Shahariar Bonaji's project",
    due: "Due in 2 h",
    priority: "medium",
    href: "/tasks",
  },
  {
    id: "t3",
    title: "Tech Zayan complete website",
    project: "Tech Zayan LLC",
    due: "Due in 2 h",
    priority: "normal",
    href: "/tasks",
  },
  {
    id: "t4",
    title: "SyncBari Onboarding design",
    project: "SyncBari project",
    due: "Due in 2 h",
    priority: "high",
    href: "/tasks",
  },
];
