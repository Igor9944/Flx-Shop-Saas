/**
 * FLEX SHOP — Reset password page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { Mail, Lock, ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function ResetPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);

  return (
    <main className="flex-1 flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="flex items-center gap-2">
          <Link
            href="/auth/login"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            {t("common.back")}
          </Link>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="flex items-center gap-2 justify-center text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            FLEX SHOP
          </Link>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t("auth.resetPassword")}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {t("auth.resetPasswordLink")}
          </p>
        </div>

        <div className="mt-8 space-y-6">
          <form className="space-y-6">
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

            <button
              type="submit"
              className="flex w-full justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-orange-500 transition-colors"
            >
              {t("auth.resetPasswordLink")}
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
