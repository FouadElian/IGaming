import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/layout/ComingSoon";
import { isValidPartnerSlug, labelForPartnerSlug, partnersNav } from "@/lib/navigation";

export function generateStaticParams() {
  return partnersNav.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = labelForPartnerSlug(slug);
  return title ? { title } : {};
}

export default async function PartnerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isValidPartnerSlug(slug)) notFound();
  return <ComingSoon />;
}
