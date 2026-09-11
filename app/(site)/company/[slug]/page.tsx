import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/layout/ComingSoon";
import { isValidCompanySlug, labelForCompanySlug, company } from "@/lib/navigation";

export function generateStaticParams() {
  return company.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = labelForCompanySlug(slug);
  return title ? { title } : {};
}

export default async function CompanyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isValidCompanySlug(slug)) notFound();
  return <ComingSoon />;
}
