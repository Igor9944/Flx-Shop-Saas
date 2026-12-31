"use client";

/**
 * FLEX SHOP — Locale layout
 *
 * Wraps every [locale] route in next-intl's NextIntlClientProvider so that
 * client components can use `useTranslations`. Also guards against unsupported
 * locales with a 404.
 */
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { Locale, locales } from "@/i18n";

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
      {children}
    </NextIntlClientProvider>
  );
}
