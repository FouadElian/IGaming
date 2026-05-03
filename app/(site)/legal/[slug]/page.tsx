import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import {
  isValidLegalSlug,
  labelForLegalSlug,
  legalLinks,
} from "@/lib/navigation";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return legalLinks.map((l) => ({ slug: l.slug }));
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isValidLegalSlug(slug)) notFound();
  const title = labelForLegalSlug(slug) ?? slug;
  return <PlaceholderPage title={title} />;
}
