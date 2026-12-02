import { Card } from "@/components/ui/card";
import type { StatItem } from "@/types/dashboard";
import { StatCard } from "./stat-card";

export function StatsOverview({ stats }: { stats: StatItem[] }) {
  return (
    <Card aria-label="Key metrics" className="p-5 md:p-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-0">
        {stats.map(({ id, ...stat }) => (
          <div key={id} className="xl:px-5 xl:first:pl-0 xl:last:pr-0 xl:not-first:border-l xl:not-first:border-stroke-300">
            <StatCard {...stat} />
          </div>
        ))}
      </div>
    </Card>
  );
}
