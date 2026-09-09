import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { ProductsGrid } from "@/components/home/ProductsGrid";
import { Solutions } from "@/components/home/Solutions";
import { ProvidersMarquee } from "@/components/home/ProvidersMarquee";
import { WhyUs } from "@/components/home/WhyUs";
import { Testimonials } from "@/components/home/Testimonials";
import { BlogPreview } from "@/components/home/BlogPreview";
import { Faq } from "@/components/home/Faq";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "iGaming platform & turnkey solutions",
  description:
    "Casino, sportsbook, payments, compliance and player engagement — one modular platform engineered for regulated iGaming operators worldwide.",
};

// Section order follows DESIGN.md "Page Patterns": bands alternate dark → light
// → dark with no dividers between them.
export default function HomePage() {
  return (
    <div className="relative">
      <Hero />
      <Stats />
      <ProductsGrid />
      <Solutions />
      <ProvidersMarquee />
      <WhyUs />
      <Testimonials />
      <BlogPreview />
      <Faq />
      <CtaSection />
    </div>
  );
}
