import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { WhyUs } from "@/components/home/WhyUs";
import { ProductsGrid } from "@/components/home/ProductsGrid";
import { Solutions } from "@/components/home/Solutions";
import { ProvidersMarquee } from "@/components/home/ProvidersMarquee";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { BlogPreview } from "@/components/home/BlogPreview";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "iGaming platform & turnkey solutions",
  description:
    "Casino, sportsbook, payments, compliance and player engagement — one modular platform engineered for regulated iGaming operators worldwide.",
};

export default function HomePage() {
  return (
    <div className="relative">
      <Hero />
      <WhyUs />
      <ProductsGrid />
      <Solutions />
      <ProvidersMarquee />
      <Stats />
      <Testimonials />
      <BlogPreview />
      <CtaSection />
    </div>
  );
}
