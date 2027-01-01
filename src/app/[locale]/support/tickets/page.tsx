/**
 * FLEX SHOP — Support tickets page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { TicketsClient } from "./TicketsClient";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function SupportTicketsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ order?: string }>;
}) {
  const { locale } = await params;
  const { order = "" } = await searchParams;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href={`/${locale}/support`}
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
        {t("common.support")}
      </Link>

      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t("support.tickets.title")}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isFr
            ? "Créez un ticket et suivez vos échanges avec l’équipe support (démo locale)."
            : "Create a ticket and follow your conversation with the support team (local demo)."}
        </p>
      </div>

      <TicketsClient locale={locale} initialOrderRef={order} />
    </main>
  );
}
