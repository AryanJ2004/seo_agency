import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "SEO Masala - Spice Up Your Digital Presence | Top SEO Agency",
  description:
    "SEO Masala is a results-driven SEO agency helping businesses rank higher, drive organic traffic, and grow revenue with proven digital marketing strategies.",
  keywords:
    "SEO agency, digital marketing, search engine optimization, SEO services, content marketing, PPC, link building",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
