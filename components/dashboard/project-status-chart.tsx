"use client";

import { useState } from "react";
import { Bar, BarChart, Cell, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { Card, CardHeader } from "@/components/ui/card";
import { PeriodSelect } from "@/components/ui/period-select";
import { cn } from "@/lib/cn";
import { formatPercent } from "@/lib/format";
import { useSvgId } from "@/lib/use-svg-id";
import type { ProjectStatusItem } from "@/types/dashboard";

interface ProjectStatusChartProps {
  data: ProjectStatusItem[];
  className?: string;
}

/**
 * Floating "12 (50%)" bubble above the active bar. Aligned to the bar's
 * left edge in the first half of the chart and its right edge in the second,
 * so it never spills outside the chart.
 */
function ValueBubble({
  x,
  y,
  width,
  text,
  align,
}: {
  x: number;
  y: number;
  width: number;
  text: string;
  align: "start" | "end";
}) {
  const bubbleWidth = text.length * 9 + 28;
  const bubbleHeight = 38;
  const left = align === "start" ? x : x + width - bubbleWidth;
  const top = y - bubbleHeight - 10;

  return (
    <g pointerEvents="none">
      <rect x={left} y={top} width={bubbleWidth} height={bubbleHeight} rx={8} fill="#fff" stroke="var(--color-stroke-300)" />
      <text
        x={left + bubbleWidth / 2}
        y={top + bubbleHeight / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fill="var(--color-text-primary-500)"
        fontSize={16}
        fontWeight={500}
      >
        {text}
      </text>
    </g>
  );
}

/** X-axis tick that puts each word on its own line, so labels never overlap on narrow screens. */
function WrappedTick({ x, y, payload }: { x?: number | string; y?: number | string; payload?: { value?: string } }) {
  const words = String(payload?.value ?? "").split(" ");
  return (
    <text x={Number(x)} y={Number(y)} textAnchor="middle" fill="var(--color-text-secondary-400)" fontSize={14}>
      {words.map((word, i) => (
        <tspan key={word} x={Number(x)} dy={i === 0 ? 12 : 18}>
          {word}
        </tspan>
      ))}
    </text>
  );
}

export function ProjectStatusChart({ data, className }: ProjectStatusChartProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const fadeId = useSvgId("status-fade");
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card className={cn("p-5 md:p-6", className)}>
      <CardHeader title="Project Status" action={<PeriodSelect label="Project status period" />} />

      <div className="relative mt-4 h-80">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 text-center">
          <p className="text-h4 font-medium text-text-primary-500">{total}</p>
          <p className="title-regular text-text-secondary-600">Total projects</p>
        </div>

        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 40, right: 0, bottom: 0, left: 0 }} barCategoryGap="14%">
            <defs>
              <linearGradient id={fadeId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-primary-200)" />
                <stop offset="100%" stopColor="var(--color-primary-50)" stopOpacity={0.4} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="status"
              axisLine={false}
              tickLine={false}
              interval={0}
              height={48}
              tick={<WrappedTick />}
            />
            {/* Headroom above the tallest bar for the total + value bubble (labels are clipped to the plot area) */}
            <YAxis hide domain={[0, (dataMax: number) => dataMax * 1.45]} />
            <Bar
              dataKey="count"
              name="Projects"
              radius={12}
              onMouseEnter={(_, index) => setActiveIndex(index)}
              label={({ x, y, width, index, value }) =>
                index === activeIndex ? (
                  <ValueBubble
                    x={Number(x)}
                    y={Number(y)}
                    width={Number(width)}
                    text={`${value} (${formatPercent(Number(value) / total)})`}
                    align={Number(index) < data.length / 2 ? "start" : "end"}
                  />
                ) : (
                  <g />
                )
              }
            >
              {data.map((item, index) => (
                <Cell
                  key={item.status}
                  className="cursor-pointer transition-[fill]"
                  fill={index === activeIndex ? "var(--color-primary-500)" : `url(#${fadeId})`}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
