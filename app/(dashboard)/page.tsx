import type { Metadata } from "next";
import { LeadSourcesChart } from "@/components/dashboard/lead-sources-chart";
import { ProjectStatusChart } from "@/components/dashboard/project-status-chart";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { StatsOverview } from "@/components/dashboard/stats-overview";
import { TaskList } from "@/components/dashboard/task-list";
import { leadSources, myTasks, projectStatus, revenueByMonth, stats } from "@/data/dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <StatsOverview stats={stats} />

      <div className="grid gap-6 xl:grid-cols-12">
        <RevenueChart data={revenueByMonth} className="xl:col-span-7" />
        <ProjectStatusChart data={projectStatus} className="xl:col-span-5" />
      </div>

      <div className="grid gap-6 xl:grid-cols-12">
        <LeadSourcesChart data={leadSources} className="xl:col-span-5" />
        <TaskList title="My Tasks (Assigned to me)" tasks={myTasks} seeAllHref="/tasks" className="xl:col-span-7" />
      </div>
    </div>
  );
}
