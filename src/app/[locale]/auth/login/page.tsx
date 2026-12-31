/**
 * FLEX SHOP — Login page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, Mail, Lock, Eye, EyeOff } from "lucide-react";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);

  return (
    <main className="flex-1 flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Link href="/" className="flex items-center gap-2 justify-center text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            FLEX SHOP
          </Link>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t("auth.welcomeBack")}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {t("auth.welcomeBackSub")}
          </p>
        </div>

        <div className="mt-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                {t("auth.emailLabel")}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                required
                className="appearance-none block w-full px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 bg-transparent border border-slate-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none transition-colors dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100 dark:placeholder:text-slate-500"
                placeholder={t("auth.emailPlaceholder")}
              />
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                {t("auth.passwordLabel")}
              </label>
              <input
                type="password"
                id="password"
                name="password"
                autoComplete="current-password"
                required
                className="appearance-none block w-full px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 bg-transparent border border-slate-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none transition-colors dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100 dark:placeholder:text-slate-500"
                placeholder={t("auth.passwordPlaceholder")}
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500 dark:border-slate-600" />
                {t("auth.rememberMe")}
              </label>
              <div className="text-sm font-medium">
                <Link
                  href="/auth/reset-password"
                  className="text-orange-600 hover:text-orange-500 dark:text-orange-400 hover:underline"
                >
                  {t("auth.forgotPassword")}
                </Link>
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-orange-500 transition-colors"
            >
              {t("auth.signIn")}
            </button>

            <p className="text-center text-sm text-slate-600 dark:text-slate-400">
              {t("auth.noAccount")}{" "}
              <Link
                href="/auth/signup"
                className="font-semibold text-orange-600 hover:text-orange-500 dark:text-orange-400"
              >
                {t("auth.signUp")}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
