import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import {
  isValidSolutionSlug,
  labelForSolutionSlug,
  solutions,
} from "@/lib/navigation";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isValidSolutionSlug(slug)) notFound();
  const title = labelForSolutionSlug(slug) ?? slug;
  return <PlaceholderPage title={title} />;
}
