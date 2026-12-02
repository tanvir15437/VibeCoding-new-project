import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Syncbari home">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        <path d="M9 2h15l-6 13H3z" fill="var(--color-primary-500)" />
        <path d="M14 17h15l-6 13H8z" fill="var(--color-primary-400)" />
      </svg>
      <span className="text-[28px] leading-none font-medium tracking-tight text-text-primary-500">
        syncbari
      </span>
    </Link>
  );
}
