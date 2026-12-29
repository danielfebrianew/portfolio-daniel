import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalog } from "@/components/component-library/catalog";
import { ComponentPage } from "@/components/component-library/ComponentPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = catalog.find((item) => item.slug === slug);
  if (!entry) return {};
  return { title: `${entry.title} | Daniel UI`, description: entry.description };
}

export default async function ComponentDetailPage({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const entry = catalog.find((item) => item.slug === slug);
  if (!entry) notFound();
  return <ComponentPage entry={entry} />;
}
