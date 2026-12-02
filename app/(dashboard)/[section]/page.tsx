import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNavItemBySlug, navItems } from "@/config/navigation";
import { EmptyState } from "@/components/ui/empty-state";

export function generateStaticParams() {
  return navItems.filter((item) => item.href !== "/").map((item) => ({ section: item.href.slice(1) }));
}

export async function generateMetadata({ params }: PageProps<"/[section]">): Promise<Metadata> {
  const { section } = await params;
  return { title: getNavItemBySlug(section)?.label };
}

export default async function SectionPage({ params }: PageProps<"/[section]">) {
  const { section } = await params;
  const item = getNavItemBySlug(section);
  // Only the sections listed in the sidebar exist; anything else is a 404.
  if (!item) notFound();

  return (
    <EmptyState
      icon={item.icon}
      title={item.label}
      description={`The ${item.label.toLowerCase()} page is coming soon.`}
    />
  );
}
