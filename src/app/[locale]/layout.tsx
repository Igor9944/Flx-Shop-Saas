/**
 * FLEX SHOP — Locale layout
 *
 * Wraps every [locale] route in next-intl's NextIntlClientProvider so that
 * client components can use `useTranslations`. Also guards against unsupported
 * locales with a 404.
 */
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { type Locale, locales } from "@/i18n";
import { Navbar } from "@/components/navigation/navbar";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { Footer } from "@/components/layout/footer";

import messagesFr from "@/messages/fr.json";
import messagesEn from "@/messages/en.json";

const messages: Record<Locale, typeof messagesFr> = {
  fr: messagesFr,
  en: messagesEn,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as Locale;

  if (!locales.includes(locale)) {
    notFound();
  }

  return (
    <NextIntlClientProvider locale={locale} messages={messages[locale]}>
      <div
        role="status"
        className="border-b border-blue-200/80 bg-blue-50/90 px-4 py-1.5 text-center text-[11px] font-medium text-blue-900 dark:border-blue-500/20 dark:bg-blue-950/60 dark:text-sky-200 sm:text-xs"
      >
        {locale === "en"
          ? "Demo mode: indicative prices only — real payments and delivery are not active yet."
          : "Mode démo : prix indicatifs — paiements et livraisons réels non activés."}
      </div>
      <Navbar locale={locale} />
      <div className="flex flex-1 flex-col">{children}</div>
      <Footer locale={locale} />
      <MobileBottomNav locale={locale} />
    </NextIntlClientProvider>
  );
}
