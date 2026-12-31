/**
 * FLEX SHOP — AI chat page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, MessageCircle, Bot } from "lucide-react";
import Chat from "./Chat";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function AIChatPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  return (
    <main className="flex-1 max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            {t("ai.chat.title")}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            {t("ai.chat.subtitle")}
          </p>
        </div>
        <Link
          href="/support"
          className="text-sm font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400 flex items-center gap-1"
        >
          <ArrowRight className="w-4 h-4" />
          {t("common.back")}
        </Link>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-border shadow-sm flex flex-col h-[600px]">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-orange-500" />
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              FLEX SHOP Assistant
            </span>
          </div>
          <span className="text-xs font-medium text-orange-500 animate-pulse">
            {isFr ? "Mode test — IA non configurée" : "Test mode — AI not configured"}
          </span>
        </div>
        <Chat />
      </div>
    </main>
  );
}
