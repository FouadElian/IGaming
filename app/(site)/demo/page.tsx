import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/ComingSoon";

export const metadata: Metadata = {
  title: "Request a demo",
  description: "See the BRRR Games catalogue and RGS running end to end.",
};

export default function DemoPage() {
  return <ComingSoon />;
}
