import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComponentPage } from "@/components/component-library/ComponentPage";
import { getComponent } from "@/sanity/components";

export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getComponent(slug);
  if (!entry) return {};
  const title = `${entry.title} | Daniel UI`;
  const description = entry.description;
  return { title, description, openGraph: { title, description } };
}

export default async function ComponentDetailPage({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const entry = await getComponent(slug);
  if (!entry) notFound();
  return <ComponentPage entry={entry} />;
}
