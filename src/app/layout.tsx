import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s — FLEX SHOP",
    default: "FLEX SHOP — Gaming Marketplace",
  },
  description:
    "FLEX SHOP — Marketplace de produits numériques gaming. Diamants, V-Bucks, COD Points, cartes cadeaux et plus. Togo & Afrique.",
  openGraph: {
    siteName: "FLEX SHOP",
    title: "FLEX SHOP — Gaming Marketplace",
    description: "Diamants, V-Bucks, COD Points, cartes cadeaux et produits numériques gaming au Togo et en Afrique.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0f172a" }, { color: "#ffffff" }],
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<Record<string, string>>;
}) {
  const locale = (await params).locale ?? "fr";

  return (
    <html lang={locale.startsWith("en") ? "en" : "fr"} dir="ltr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
