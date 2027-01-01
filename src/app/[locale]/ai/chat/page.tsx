/**
 * FLEX SHOP — AI chat page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ChevronLeft, Bot } from "lucide-react";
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
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href={`/${locale}/support`}
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
        {t("common.support")}
      </Link>

      <div className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t("ai.chat.title")}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("ai.chat.subtitle")}
        </p>
      </div>

      <div className="fs-card flex h-[calc(100vh-16rem)] min-h-[440px] max-h-[640px] flex-col overflow-hidden">
        <div className="flex items-center justify-between border-b border-border bg-card px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Bot className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">
                FLEX SHOP Assistant
              </p>
              <p className="text-[11px] text-muted-foreground">
                {isFr ? "Mode test — IA non connectée" : "Test mode — AI not connected"}
              </p>
            </div>
          </div>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
            {isFr ? "Démo" : "Demo"}
          </span>
        </div>
        <Chat locale={locale} />
      </div>
    </main>
  );
}
