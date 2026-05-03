import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { Aurora } from "@/components/ui/Aurora";
import { Container } from "@/components/ui/Container";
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
    body: "Valletta, Malta &middot; London, UK &middot; Yerevan, AM",
    href: "#",
  },
];

export default function ContactPage() {
  const email = contactEmail();

  return (
    <section className="relative isolate overflow-hidden">
      <Aurora variant="cyan" />
      <Container className="relative py-24 sm:py-32">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Contact
          </p>
          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Let&rsquo;s scope something real
          </h1>
          <p className="mt-6 text-pretty text-lg text-muted-strong">
            One inbox per intent. We aim to reply within a single business day —
            often sooner during European hours.
          </p>
        </Reveal>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map(({ icon: Icon, label, body, href }) => (
            <li key={label}>
              <a
                href={href}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface/55 p-6 transition-colors hover:border-accent/50"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-border-strong bg-background/70 text-accent">
                  <Icon className="size-5" />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-muted">
                  {label}
                </p>
                <p
                  className="mt-1 text-base font-medium text-foreground"
                  dangerouslySetInnerHTML={{ __html: body }}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 rounded-3xl border border-border bg-surface/50 p-8 sm:p-12">
          <h2 className="text-2xl font-semibold tracking-tight">
            General inquiries
          </h2>
          <p className="mt-3 max-w-2xl text-muted-strong">
            Not sure which inbox? Send us a note and we&rsquo;ll route you to
            the right team within a business day.
          </p>
          <a
            href={`mailto:${email}`}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_60px_-15px_var(--accent-glow)] transition-colors hover:bg-accent-hover"
          >
            Email {email}
          </a>
        </div>
      </Container>
    </section>
  );
}
