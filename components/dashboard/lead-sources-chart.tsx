"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { Card, CardHeader } from "@/components/ui/card";
import { LegendItem } from "@/components/ui/legend-item";
import { PeriodSelect } from "@/components/ui/period-select";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";
import type { LeadSource } from "@/types/dashboard";

interface LeadSourcesChartProps {
  data: LeadSource[];
  className?: string;
}

/** Half-donut (gauge) with the total in the middle and a legend below. */
export function LeadSourcesChart({ data, className }: LeadSourcesChartProps) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card className={cn("flex flex-col p-5 md:p-6", className)}>
      <CardHeader title="Lead Sources" action={<PeriodSelect label="Lead sources period" />} />

      <div className="relative mx-auto mt-6 w-full max-w-85">
        <ResponsiveContainer width="100%" aspect={340 / 230}>
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="source"
              cx="50%"
              cy="74%"
              startAngle={200}
              endAngle={-20}
              innerRadius="94%"
              outerRadius="130%"
              paddingAngle={3}
              cornerRadius={10}
              minAngle={8}
              stroke="none"
            >
              {data.map((item) => (
                <Cell key={item.source} fill={item.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-x-0 top-[48%] text-center">
          <p className="heading-3 font-medium text-text-primary-300">{formatNumber(total)}</p>
          <p className="title-large-medium text-text-primary-300">Total</p>
        </div>
      </div>

      <ul className="mt-6 flex flex-wrap justify-center gap-3">
        {data.map((item) => (
          <LegendItem key={item.source} color={item.color}>
            {item.source} : {formatNumber(item.count)}
          </LegendItem>
        ))}
      </ul>
    </Card>
  );
}
