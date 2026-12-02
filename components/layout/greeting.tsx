"use client";

import { Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { getGreeting } from "@/lib/format";

const subscribe = () => () => {};
const getClientGreeting = () => getGreeting(new Date());
const getServerGreeting = () => "Hello";

/** Time-of-day greeting, read from the viewer's clock (server renders "Hello"). */
export function Greeting({ name }: { name: string }) {
  const greeting = useSyncExternalStore(subscribe, getClientGreeting, getServerGreeting);

  return (
    <h1 className="flex min-w-0 items-center gap-2 title-large-medium text-text-primary-500 md:heading-6-medium">
      <span className="truncate">
        {greeting}, {name}!
      </span>
      <Sun className="size-6 shrink-0 text-warning-500" aria-hidden />
    </h1>
  );
}
