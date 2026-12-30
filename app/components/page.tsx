import { catalog } from "@/components/component-library/catalog";
import { ComponentPage } from "@/components/component-library/ComponentPage";

export default function ComponentsPage() {
  return <ComponentPage entry={catalog[0]} />;
}
