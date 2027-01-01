/**
 * FLEX SHOP — Games listing page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import { GamesCatalog } from "./GamesCatalog";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function GamesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ search?: string; category?: string }>;
}) {
  const { locale } = await params;
  const { search = "", category = "" } = await searchParams;
  const t = await getTranslations(locale);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t("games.title")}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">
          {t("games.subtitle")}
        </p>
      </div>
      <GamesCatalog
        locale={locale}
        initialQuery={search}
        initialCategory={category}
      />
    </main>
  );
}
