import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import {
  isValidProductSlug,
  labelForProductSlug,
  products,
} from "@/lib/navigation";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isValidProductSlug(slug)) notFound();
  const title = labelForProductSlug(slug) ?? slug;
  return <PlaceholderPage title={title} />;
}
