import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/ComingSoon";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to the BRRR Games team about catalogue, studio partnership or operator integration.",
};

export default function ContactPage() {
  return <ComingSoon />;
}
