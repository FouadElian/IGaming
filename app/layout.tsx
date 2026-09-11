import type { Metadata } from "next";
import { Anton, Outfit, Roboto_Condensed } from "next/font/google";
import "./globals.css";

// Wide voice — stands in for SOFTSWISS's Onweer Var. Light, wide, geometric,
// sentence case. Carries hero and statement lines.
const wide = Outfit({
  variable: "--font-wide-face",
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  display: "swap",
});

// Condensed voice — stands in for Hacksaw's display. Single weight, uppercase
// only. Carries section headings.
const display = Anton({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Body, as observed on hacksawgaming.com.
const body = Roboto_Condensed({
  variable: "--font-body-face",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BRRR Games — slots, scratchcards & instant win",
    template: "%s | BRRR Games",
  },
  description:
    "Premium slots, scratchcards and instant-win games for licensed operators. One remote gaming server, monthly releases, certified where you operate.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${wide.variable} ${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#0b0b0f] text-white">
        {children}
      </body>
    </html>
  );
}
