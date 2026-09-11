import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/ComingSoon";

export const metadata: Metadata = {
  title: "Operator login",
  description: "Sign in to the BRRR Games operator back office.",
};

export default function LoginPage() {
  return <ComingSoon />;
}
