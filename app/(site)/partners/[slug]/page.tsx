import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import {
  isValidPartnerSlug,
  labelForPartnerSlug,
  partnersNav,
} from "@/lib/navigation";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return partnersNav.map((p) => ({ slug: p.slug }));
}

export default async function PartnerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isValidPartnerSlug(slug)) notFound();
  const title = labelForPartnerSlug(slug) ?? slug;
  return <PlaceholderPage title={title} />;
}
