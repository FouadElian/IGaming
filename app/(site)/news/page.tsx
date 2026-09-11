import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/ComingSoon";

export const metadata: Metadata = {
  title: "News",
  description: "Releases, certifications and operator launches from BRRR Games.",
};

export default function NewsPage() {
  return <ComingSoon />;
}
