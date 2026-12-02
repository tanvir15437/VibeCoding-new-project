import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { Task } from "@/types/dashboard";
import { TaskItem } from "./task-item";

interface TaskListProps {
  title: string;
  tasks: Task[];
  seeAllHref?: string;
  className?: string;
}

export function TaskList({ title, tasks, seeAllHref, className }: TaskListProps) {
  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader
        title={title}
        className="border-b border-stroke-300 px-5 py-4 md:px-6"
        action={
          seeAllHref && (
            <Link href={seeAllHref} className={buttonVariants({ variant: "outline", size: "sm" })}>
              See All
            </Link>
          )
        }
      />
      <ul className="py-2">
        {tasks.map(({ id, ...task }) => (
          <li key={id}>
            <TaskItem {...task} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
