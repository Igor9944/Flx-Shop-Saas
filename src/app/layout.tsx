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
    default: "FLEX SHOP — Gaming & Digital Marketplace",
  },
  description:
    "FLEX SHOP — Marketplace de produits numériques gaming : diamants, UC, V-Bucks, cartes cadeaux et abonnements. Togo & Afrique de l’Ouest.",
  openGraph: {
    siteName: "FLEX SHOP",
    title: "FLEX SHOP — Gaming & Digital Marketplace",
    description:
      "Diamants, UC, V-Bucks, cartes cadeaux et produits numériques gaming au Togo et en Afrique.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b1016" },
    { color: "#f8fafc" },
  ],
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
    <html
      lang={locale.startsWith("en") ? "en" : "fr"}
      dir="ltr"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider>{children}</ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
