import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function LoginPage() {
  return (
    <Section tone="dark">
      <Container>
        <h1 className="display-lg text-foreground">Sign in</h1>
        <p className="mt-7 max-w-md text-pretty text-base leading-relaxed text-muted">
          Operator console access is provisioned by your account team. If you
          need credentials or SSO setup, reach out and we will route you to the
          right technical contact.
        </p>
        <Link
          href="/contact"
          className="mt-9 inline-flex items-center rounded-card bg-accent px-5 py-2.5 text-[0.8125rem] font-medium text-white transition-colors hover:bg-accent-hover"
        >
          Contact us to enable access
        </Link>
      </Container>
    </Section>
  );
}
