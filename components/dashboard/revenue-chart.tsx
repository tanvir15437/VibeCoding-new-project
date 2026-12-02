"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardHeader } from "@/components/ui/card";
import { ChartTooltip } from "@/components/ui/chart-tooltip";
import { PeriodSelect } from "@/components/ui/period-select";
import { cn } from "@/lib/cn";
import { formatLakh } from "@/lib/format";
import { useSvgId } from "@/lib/use-svg-id";
import type { RevenuePoint } from "@/types/dashboard";

const axisTick = { fill: "var(--color-text-primary-400)", fontSize: 14 };

interface RevenueChartProps {
  data: RevenuePoint[];
  className?: string;
}

export function RevenueChart({ data, className }: RevenueChartProps) {
  const gradientId = useSvgId("revenue-fill");

  return (
    <Card className={cn("p-5 md:p-6", className)}>
      <CardHeader title="Revenue Overview" action={<PeriodSelect label="Revenue period" />} />

      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-primary-500)" stopOpacity={0.22} />
                <stop offset="100%" stopColor="var(--color-primary-500)" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid horizontal={false} stroke="var(--color-stroke-300)" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={12} tick={axisTick} />
            <YAxis
              axisLine={false}
              tickLine={false}
              width={52}
              domain={[0, 40]}
              ticks={[0, 10, 20, 30, 40]}
              tickFormatter={formatLakh}
              tick={axisTick}
            />
            <Tooltip
              cursor={{ stroke: "var(--color-primary-300)", strokeDasharray: "4 4" }}
              content={<ChartTooltip valueFormatter={formatLakh} />}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="var(--color-primary-500)"
              strokeWidth={2.5}
              fill={`url(#${gradientId})`}
              activeDot={{ r: 5, fill: "#fff", stroke: "var(--color-primary-500)", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
