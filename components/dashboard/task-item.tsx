import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import type { Task, TaskPriority, Tone } from "@/types/dashboard";

const priority: Record<TaskPriority, { label: string; tone: Tone }> = {
  high: { label: "High", tone: "danger" },
  medium: { label: "Medium", tone: "warning" },
  normal: { label: "Normal", tone: "success" },
};

export function TaskItem({ title, project, due, priority: level, href }: Omit<Task, "id">) {
  const { label, tone } = priority[level];

  return (
    <article className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-6 md:px-6">
      <div className="min-w-0 flex-1">
        <h3 className="title-medium text-text-primary-500">{title}</h3>
        <p className="mt-1 body-regular text-text-secondary-500">{project}</p>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        <p className="body-small-regular text-text-secondary-500">{due}</p>
        <Badge tone={tone}>{label}</Badge>
        <Link
          href={href}
          aria-label={`Open task: ${title}`}
          className={buttonVariants({ variant: "outline", size: "icon-sm", className: "ml-auto sm:ml-0" })}
        >
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
