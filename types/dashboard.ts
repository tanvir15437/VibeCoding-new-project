import type { LucideIcon } from "lucide-react";

/** Color roles shared by badges, icons and indicators. Maps to tokens in globals.css. */
export type Tone = "primary" | "success" | "warning" | "danger" | "info" | "accent" | "gold";

export type TrendDirection = "up" | "down";

export interface Trend {
  /** Percentage change, e.g. 18 for 18% */
  value: number;
  direction: TrendDirection;
  /** Comparison label, e.g. "vs last month" */
  label: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  icon: LucideIcon;
  tone: Tone;
  trend?: Trend;
  link?: { label: string; href: string };
}

export interface RevenuePoint {
  month: string;
  /** Revenue in lakh (৳) */
  revenue: number;
}

export interface ProjectStatusItem {
  status: string;
  count: number;
}

export interface LeadSource {
  source: string;
  count: number;
  /** CSS color, ideally a token: var(--color-chart-1) */
  color: string;
}

export type TaskPriority = "high" | "medium" | "normal";

export interface Task {
  id: string;
  title: string;
  project: string;
  due: string;
  priority: TaskPriority;
  href: string;
}

export type Period = "weekly" | "monthly" | "yearly";
