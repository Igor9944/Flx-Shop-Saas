/**
 * FLEX SHOP — next-intl server-side translation
 *
 * Provides getTranslations for server components. Accepts an explicit locale
 * parameter (from params) to avoid reading cookies during prerendering.
 * Falls back to the NEXT_LOCALE cookie or default locale when locale is omitted.
 */
import { getTranslations as getGTLTranslations } from "next-intl/server";
import { cookies } from "next/headers";
import { locales, defaultLocale } from "../i18n";

const SUPPORTED_LOCALES: readonly string[] = locales;

export async function getTranslations(locale?: string) {
  const resolvedLocale = locale ?? (await getLocaleFromCookie());
  return getGTLTranslations({ locale: resolvedLocale });
}

export async function getTranslationsNamespace(
  namespace: string,
  locale?: string
) {
  const resolvedLocale = locale ?? (await getLocaleFromCookie());
  return getGTLTranslations({ locale: resolvedLocale, namespace });
}

async function getLocaleFromCookie(): Promise<string> {
  try {
    const cookieStore = await cookies();
    const cookieLocale = cookieStore.get("NEXT_LOCALE")?.value;
    if (cookieLocale && SUPPORTED_LOCALES.includes(cookieLocale)) {
      return cookieLocale;
    }
  } catch {
    // cookies() may throw outside of a request context
  }
  return defaultLocale;
}
