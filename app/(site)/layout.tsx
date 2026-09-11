import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Black is the canvas (DESIGN.md); white bands are opted into per section.
    // The header floats over the hero and solidifies on scroll, so `main`
    // carries no top padding.
    <div
      data-tone="ink"
      className="flex min-h-screen flex-col bg-background text-foreground"
    >
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
