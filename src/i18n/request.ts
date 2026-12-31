/**
 * FLEX SHOP — next-intl request configuration
 *
 * Loads messages for the current request's locale. When getTranslations is
 * called with an explicit locale (as all prerendered pages do), requestLocale
 * resolves to that locale and no cookies are read during prerendering.
 */
import { getRequestConfig, type GetRequestConfigParams } from "next-intl/server";
import frMessages from "../messages/fr.json";
import enMessages from "../messages/en.json";
import { locales, type Locale } from "../i18n";

const MESSAGES: Record<Locale, typeof frMessages> = {
  fr: frMessages,
  en: enMessages,
};

export default getRequestConfig(async ({ requestLocale }: GetRequestConfigParams) => {
  const requested = await requestLocale;
  const locale: Locale =
    locales.includes(requested as Locale) ? (requested as Locale) : "fr";

  return {
    locale,
    messages: MESSAGES[locale],
  };
});
