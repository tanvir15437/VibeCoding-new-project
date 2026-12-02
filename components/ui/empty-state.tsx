import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function EmptyState({ icon: Icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex min-h-96 flex-col items-center justify-center rounded-2xl border border-dashed border-stroke-500 p-8 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-primary-50 text-primary-500">
        <Icon className="size-7" aria-hidden />
      </span>
      <h1 className="mt-4 heading-5">{title}</h1>
      <p className="mt-2 max-w-md body-regular text-text-secondary-500">{description}</p>
    </div>
  );
}
