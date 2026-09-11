import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/layout/ComingSoon";
import { isValidLegalSlug, labelForLegalSlug, legalLinks } from "@/lib/navigation";

export function generateStaticParams() {
  return legalLinks.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = labelForLegalSlug(slug);
  return title ? { title } : {};
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isValidLegalSlug(slug)) notFound();
  return <ComingSoon />;
}
