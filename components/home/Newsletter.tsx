import { AtSign } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { UnderlineField } from "@/components/ui/Field";

/**
 * SOFTSWISS's subscribe bar: a bordered rounded panel with an accent glyph,
 * copy left, and a bare underline field plus submit right. The one place the
 * 12px radius is paired with a 0px field.
 */
export function Newsletter() {
  return (
    <Section pad="tight">
      <Container>
        <Reveal>
          <form className="rounded-card grid grid-cols-1 gap-8 border border-rule p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
            <div className="flex gap-5 lg:col-span-6">
              <AtSign
                aria-hidden
                className="mt-1 size-7 shrink-0 text-accent-fg"
                strokeWidth={1.5}
              />
              <div>
                <h2 className="wide-lg">Get our latest news</h2>
                <p className="mt-3 max-w-[44ch] text-[0.9375rem] leading-relaxed text-muted">
                  Subscribe and pick the news you want to receive, from company
                  updates to product insights and more.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex items-end gap-4">
                <UnderlineField
                  label="Email address"
                  name="newsletter-email"
                  type="email"
                  required
                  placeholder="example@gmail.com"
                  className="flex-1"
                />
                <Button type="submit">Subscribe</Button>
              </div>
              <p className="mt-4 text-[0.8125rem] text-muted">
                No spam. We promise.
              </p>
            </div>
          </form>
        </Reveal>
      </Container>
    </Section>
  );
}
