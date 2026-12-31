/**
 * FLEX SHOP — Signup page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { Mail, Lock, User, Phone } from "lucide-react";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function SignupPage({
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
            {t("auth.createAccount")}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {t("auth.createAccountSub")}
          </p>
        </div>

        <div className="mt-8 space-y-6">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("auth.firstNameLabel")}
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  autoComplete="given-name"
                  required
                  className="appearance-none block w-full px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 bg-transparent border border-slate-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none transition-colors dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100 dark:placeholder:text-slate-500"
                  placeholder={t("auth.firstNamePlaceholder")}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("auth.lastNameLabel")}
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  autoComplete="family-name"
                  required
                  className="appearance-none block w-full px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 bg-transparent border border-slate-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none transition-colors dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100 dark:placeholder:text-slate-500"
                  placeholder={t("auth.lastNamePlaceholder")}
                />
              </div>
            </div>

            <div className="space-y-2">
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

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("auth.phoneLabel")}
                </label>
              </div>
              <input
                type="tel"
                id="phone"
                name="phone"
                autoComplete="tel"
                className="appearance-none block w-full px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 bg-transparent border border-slate-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none transition-colors dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100 dark:placeholder:text-slate-500"
                placeholder={t("auth.phonePlaceholder")}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                {t("auth.passwordLabel")}
              </label>
              <input
                type="password"
                id="password"
                name="password"
                autoComplete="new-password"
                required
                minLength={8}
                className="appearance-none block w-full px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 bg-transparent border border-slate-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none transition-colors dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100 dark:placeholder:text-slate-500"
                placeholder={t("auth.passwordPlaceholder")}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                {t("auth.confirmPasswordLabel")}
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                autoComplete="new-password"
                required
                minLength={8}
                className="appearance-none block w-full px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 bg-transparent border border-slate-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none transition-colors dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100 dark:placeholder:text-slate-500"
                placeholder={t("auth.passwordPlaceholder")}
              />
            </div>

            <button
              type="submit"
              className="flex w-full justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-orange-500 transition-colors"
            >
              {t("auth.signUp")}
            </button>
          </form>

          <p className="text-center text-sm text-slate-600 dark:text-slate-400">
            {t("auth.haveAccount")}{" "}
            <Link
              href="/auth/login"
              className="font-semibold text-orange-600 hover:text-orange-500 dark:text-orange-400"
            >
              {t("auth.signIn")}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
