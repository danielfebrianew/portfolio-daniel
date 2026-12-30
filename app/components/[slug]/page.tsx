import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComponentPage } from "@/components/component-library/ComponentPage";
import { catalog } from "@/components/component-library/catalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.map(({ slug }) => ({ slug }));
}

function getComponent(slug: string) {
  const entry = catalog.find(item => item.slug === slug);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getComponent(slug);
  const title = `${entry.title} | Daniel UI`;
  const description = entry.description;
  return { title, description, openGraph: { title, description } };
}

export default async function ComponentDetailPage({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  return <ComponentPage entry={getComponent(slug)} />;
}
