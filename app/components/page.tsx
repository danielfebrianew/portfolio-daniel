import { ComponentPage } from "@/components/component-library/ComponentPage";
import { getCatalog, getComponent } from "@/sanity/components";

export default async function ComponentsPage() {
  const [first] = await getCatalog();
  const entry = first && await getComponent(first.slug);
  if (!entry) return <p>No components published yet.</p>;
  return <ComponentPage entry={entry} />;
}
