/**
 * FLEX SHOP — Orders page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { OrdersClient } from "./OrdersClient";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function OrdersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {t("orders.title")}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isFr
              ? "Aperçu de démonstration — cliquez sur une commande pour voir le suivi détaillé."
              : "Demo preview — select an order to view its full status timeline."}
          </p>
        </div>
        <Link href={`/${locale}/games`} className="fs-btn-primary self-start sm:self-auto">
          {isFr ? "Nouvelle commande" : "New order"}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <OrdersClient locale={locale} />
    </main>
  );
}
