interface ChartTooltipProps {
  /** Injected by Recharts */
  active?: boolean;
  /** Injected by Recharts */
  payload?: ReadonlyArray<{ value?: unknown }>;
  /** Injected by Recharts */
  label?: string | number;
  valueFormatter?: (value: number) => string;
}

/** Shared tooltip for Recharts: <Tooltip content={<ChartTooltip valueFormatter={fn} />} /> */
export function ChartTooltip({ active, payload, label, valueFormatter = String }: ChartTooltipProps) {
  const value = payload?.[0]?.value;
  if (!active || typeof value !== "number") return null;

  return (
    <div className="rounded-lg border border-stroke-300 bg-white px-3 py-2 shadow-lg">
      <p className="caption-medium text-text-secondary-500">{label}</p>
      <p className="body-semibold text-text-primary-500">{valueFormatter(value)}</p>
    </div>
  );
}
