import type { Metadata } from "next";
import { Nunito, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCallBar } from "@/components/layout/MobileCallBar";
import { business } from "@/data/business";

// Two-family limit per seo-playbook §9; next/font self-hosts both in the
// static export with font-display: swap. Variables feed globals.css @theme.
const heading = Nunito({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const body = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.domain),
  title: {
    default: `${business.name} — Pool Cleaning & Service in the Rio Grande Valley, TX`,
    template: `%s | ${business.name}`,
  },
  description: `${business.name} keeps Rio Grande Valley pools clean, balanced, and swim-ready. Call ${business.phone.display}.`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
