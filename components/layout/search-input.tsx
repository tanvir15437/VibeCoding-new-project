"use client";

import { Search } from "lucide-react";
import { useEffect, useRef } from "react";
import { Kbd } from "@/components/ui/kbd";

/** Sidebar search. ⌘F / Ctrl+F focuses it (as shown in the design). */
export function SearchInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "f") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <label className="flex h-12 items-center gap-2.5 rounded-xl border border-stroke-400 bg-white px-3.5 focus-within:border-primary-400">
      <Search className="size-5 shrink-0 text-text-secondary-500" aria-hidden />
      <input
        ref={inputRef}
        type="search"
        placeholder="Search here.."
        aria-label="Search"
        className="min-w-0 flex-1 bg-transparent body-regular text-text-primary-500 outline-none placeholder:text-text-secondary-500"
      />
      <span className="flex gap-1" aria-hidden>
        <Kbd>⌘</Kbd>
        <Kbd>F</Kbd>
      </span>
    </label>
  );
}
