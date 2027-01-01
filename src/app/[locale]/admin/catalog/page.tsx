/**
 * FLEX SHOP — Admin catalog with real Supabase data
 */
import { createServiceClient } from "@/lib/supabase/service";
import { getTranslations } from "@/i18n/server";
import { Plus, Search, Edit3, Trash2, Eye, Copy, CheckCircle2, AlertCircle } from "lucide-react";
import Link from "next/link";

export default async function AdminCatalogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  const service = createServiceClient();

  const [{ data: products }, { data: games }] = await Promise.all([
    service.from("products").select("*, games(name), categories(name)").order("created_at", { ascending: false }).limit(100),
    service.from("games").select("id, name, slug").order("name"),
  ]);

  const totalProducts = products?.length ?? 0;
  const activeProducts = products?.filter(p => p.status === "active").length ?? 0;
  const draftProducts = products?.filter(p => p.status === "draft").length ?? 0;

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

  const getTypeBadge = (type: string) => {
    const colors: Record<string, string> = {
      DIRECT_TOPUP: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-sky-300",
      EMAIL_CODE: "bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300",
      SUBSCRIPTION: "bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
    };
    return (
      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${colors[type] || "bg-gray-50 text-gray-700"}`}>
        {type}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">{t("admin.productsTitle")}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {isFr ? "Gérez les produits, prix, catégories et disponibilité." : "Manage products, pricing, categories, and availability."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="fs-card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">{isFr ? "Total produits" : "Total products"}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{totalProducts}</p>
            </div>
          </div>
        </div>
        <div className="fs-card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">{isFr ? "Actifs" : "Active"}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{activeProducts}</p>
            </div>
          </div>
        </div>
        <div className="fs-card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">{isFr ? "Brouillons" : "Drafts"}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{draftProducts}</p>
            </div>
          </div>
        </div>
      </div>

      {products && products.length > 0 ? (
        <div className="fs-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <th className="px-6 py-3.5">{isFr ? "Produit" : "Product"}</th>
                  <th className="px-6 py-3.5">{isFr ? "Jeu" : "Game"}</th>
                  <th className="px-6 py-3.5">{isFr ? "Type" : "Type"}</th>
                  <th className="px-6 py-3.5">{t("common.status")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {products.map((product: any) => (
                  <tr key={product.id} className="transition-colors hover:bg-muted/40">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-foreground">{product.name}</div>
                      <div className="text-xs text-muted-foreground">{product.slug}</div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{product.games?.name ?? "—"}</td>
                    <td className="px-6 py-4">{getTypeBadge(product.type)}</td>
                    <td className="px-6 py-4">{getStatusBadge(product.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="fs-card flex flex-col items-center justify-center py-12 text-center">
          <AlertCircle className="mb-3 h-12 w-12 text-muted-foreground/40" />
          <p className="text-sm font-medium text-muted-foreground">{t("admin.noData")}</p>
        </div>
      )}
    </div>
  );
}
