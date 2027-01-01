/**
 * FLEX SHOP — Admin games with real Supabase data
 */
import { createServiceClient } from "@/lib/supabase/service";
import { getTranslations } from "@/i18n/server";
import { Gamepad2, Package, CheckCircle2, AlertCircle } from "lucide-react";

export default async function AdminGamesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  const service = createServiceClient();

  const [{ data: games }, { data: products }] = await Promise.all([
    service.from("games").select("*, categories(name)").order("name"),
    service.from("products").select("game_id, status").eq("status", "active"),
  ]);

  const activeGames = games?.filter(g => g.status === "active").length ?? 0;
  const totalProducts = products?.length ?? 0;

  const getStatusBadge = (status: string) => {
    if (status === "active") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30">
          <CheckCircle2 className="h-3 w-3" />
          {t("admin.active")}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30">
        <AlertCircle className="h-3 w-3" />
        {isFr ? "Brouillon" : "Draft"}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">{t("admin.gamesTitle")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {isFr ? "Gérez les jeux, éditeurs et catalogues associés." : "Manage games, publishers, and associated catalogs."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="fs-card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">{isFr ? "Total des jeux" : "Total games"}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{games?.length ?? 0}</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400">
              <Gamepad2 className="h-5 w-5" />
            </span>
          </div>
        </div>
        <div className="fs-card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">{isFr ? "Jeux actifs" : "Active games"}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{activeGames}</p>
            </div>
          </div>
        </div>
        <div className="fs-card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">{isFr ? "Produits actifs" : "Active products"}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{totalProducts}</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400">
              <Package className="h-5 w-5" />
            </span>
          </div>
        </div>
      </div>

      {games && games.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((game: any) => {
            const gameProducts = products?.filter(p => p.game_id === game.id).length ?? 0;
            return (
              <div key={game.id} className="fs-card fs-card-hover p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-foreground">{game.name}</h3>
                  {getStatusBadge(game.status)}
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  {game.publisher && <p><span className="font-medium">Éditeur:</span> {game.publisher}</p>}
                  {game.platform && <p><span className="font-medium">Plateforme:</span> {game.platform}</p>}
                  <p><span className="font-medium">{isFr ? "Produits" : "Products"}:</span> {gameProducts}</p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="fs-card flex flex-col items-center justify-center py-12 text-center">
          <Gamepad2 className="mb-3 h-12 w-12 text-muted-foreground/40" />
          <p className="text-sm font-medium text-muted-foreground">{t("admin.noData")}</p>
        </div>
      )}
    </div>
  );
}
