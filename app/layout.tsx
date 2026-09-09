import type { Metadata } from "next";
import { Outfit, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

// Display face — stands in for SOFTSWISS' proprietary Onweer Var.
// Only Light (300) and Regular (400) are used; headings are never bold.
const display = Outfit({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["300", "400", "800"],
});

// Body face — stands in for TT Turns.
const body = Hanken_Grotesk({
  variable: "--font-body-face",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "BRRR Games",
    template: "%s | BRRR Games",
  },
  description: "iGaming software and platform solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}
