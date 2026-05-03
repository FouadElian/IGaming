import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import {
  company,
  isValidCompanySlug,
  labelForCompanySlug,
} from "@/lib/navigation";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return company.map((c) => ({ slug: c.slug }));
}

export default async function CompanyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isValidCompanySlug(slug)) notFound();
  const title = labelForCompanySlug(slug) ?? slug;
  return <PlaceholderPage title={title} />;
}
