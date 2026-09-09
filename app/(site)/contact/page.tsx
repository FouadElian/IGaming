import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { BrandSweep } from "@/components/ui/BrandSweep";
import { Reveal } from "@/components/ui/Reveal";
import { contactEmail } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Talk to our team about platform, partnerships, support or media requests.",
};

const channels = [
  {
    icon: Mail,
    label: "Sales & partnerships",
    body: "info@example.com",
    href: "mailto:info@example.com",
  },
  {
    icon: MessageSquare,
    label: "Operator support",
    body: "24/7 in-platform chat & ticketing",
    href: "/demo",
  },
  {
    icon: Phone,
    label: "Press & media",
    body: "press@example.com",
    href: "mailto:press@example.com",
  },
  {
    icon: MapPin,
    label: "Headquarters",
    body: "Valletta, Malta · London, UK · Yerevan, AM",
    href: "#",
  },
];

export default function ContactPage() {
  const email = contactEmail();

  return (
    <>
      <Section tone="dark" pad="none" className="isolate overflow-hidden">
        <BrandSweep />
        <Container className="relative py-24 sm:py-32">
          <Reveal className="max-w-2xl">
            <p className="mb-5 flex items-center gap-2.5 text-sm text-muted">
              <span className="inline-block h-px w-6 bg-accent" />
              Contact
            </p>
            <h1 className="display-lg text-balance text-foreground">
              Get in Touch
            </h1>
            <p className="mt-7 max-w-md text-pretty text-base leading-relaxed text-muted">
              One inbox per intent. We aim to reply within a single business day
              — often sooner during European hours.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map(({ icon: Icon, label, body, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="group flex h-full flex-col rounded-card border border-border bg-surface p-7 transition-colors hover:border-border-strong"
                >
                  <Icon className="size-6 text-accent" strokeWidth={1.25} />
                  <p className="mt-6 text-[0.8125rem] text-muted">{label}</p>
                  <p className="mt-1.5 text-[0.9375rem] text-foreground">
                    {body}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="light">
        <Container>
          <h2 className="display-lg text-foreground">General inquiries</h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            Not sure which inbox? Send us a note and we&rsquo;ll route you to
            the right team within a business day.
          </p>
          <a
            href={`mailto:${email}`}
            className="mt-9 inline-flex items-center rounded-card bg-accent px-5 py-2.5 text-[0.8125rem] font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Email {email}
          </a>
        </Container>
      </Section>
    </>
  );
}
