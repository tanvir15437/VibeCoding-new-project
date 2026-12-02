import { Link2 } from "lucide-react";
import Link from "next/link";
import { TrendIndicator } from "@/components/ui/trend-indicator";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";
import { gradientToneClasses } from "@/lib/tones";
import type { StatItem } from "@/types/dashboard";

export function StatCard({ label, value, icon: Icon, tone, trend, link }: Omit<StatItem, "id">) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2.5">
        <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-full shadow-sm", gradientToneClasses[tone])}>
          <Icon className="size-5" aria-hidden />
        </span>
        <h3 className="body-regular text-text-secondary-600 2xl:title-regular">{label}</h3>
      </div>

      <p className="text-h4 font-medium text-text-primary-500">{formatNumber(value)}</p>

      {trend && <TrendIndicator {...trend} />}
      {link && (
        <Link
          href={link.href}
          className="inline-flex w-fit items-center gap-1 body-regular text-danger-600 underline underline-offset-4 hover:text-danger-700"
        >
          {link.label}
          <Link2 className="size-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}
