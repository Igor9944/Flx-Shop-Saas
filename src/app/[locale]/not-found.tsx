/**
 * FLEX SHOP — Not found page for locale routes
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, AlertCircle } from "lucide-react";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function NotFound({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const paramsData = (await params) ?? {};
  const { locale } = paramsData;
  const t = await getTranslations(locale);

  return (
    <main className="flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 mb-4">
          <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
          {t("errors.notFound")}
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          La page que vous recherchez n'existe pas.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          {t("common.home")}
        </Link>
      </div>
    </main>
  );
}
