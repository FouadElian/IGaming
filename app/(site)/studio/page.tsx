import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/ComingSoon";

export const metadata: Metadata = {
  title: "Studio partnership",
  description: "Get your games to market on the BRRR remote gaming server.",
};

export default function StudioPage() {
  return <ComingSoon />;
}
