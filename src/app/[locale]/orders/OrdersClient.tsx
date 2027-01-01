"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Clock, CheckCircle2, Package, ArrowRight } from "lucide-react";
import { useDemoOrdersStore, type DemoOrderStatus } from "@/stores/demo-orders";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<DemoOrderStatus, string> = {
  completed:
    "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30",
  processing:
    "bg-blue-50 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-sky-300 dark:ring-blue-500/30",
  pending:
    "bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30",
};

export function OrdersClient({ locale }: { locale: string }) {
  const orders = useDemoOrdersStore((state) => state.orders);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"" | DemoOrderStatus>("");
  const isFr = locale === "fr";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus = !statusFilter || order.status === statusFilter;
      const productName = isFr ? order.productFr : order.productEn;
      const matchesQuery =
        !q ||
        order.id.toLowerCase().includes(q) ||
        productName.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [isFr, orders, query, statusFilter]);

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(isFr ? "fr-FR" : "en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const statusLabel = (status: DemoOrderStatus) => {
    if (status === "completed") return isFr ? "Livrée" : "Delivered";
    if (status === "processing") return isFr ? "En traitement" : "Processing";
    return isFr ? "En attente" : "Pending";
  };

  return (
    <div className="space-y-5">
      {/* Filters */}
      <div className="fs-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isFr ? "Rechercher par référence ou jeu..." : "Search by ID or game..."
            }
            className="fs-input pl-10"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {(
            [
              ["", isFr ? "Toutes" : "All"],
              ["completed", isFr ? "Livrées" : "Delivered"],
              ["processing", isFr ? "En cours" : "Processing"],
              ["pending", isFr ? "En attente" : "Pending"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value || "all"}
              type="button"
              onClick={() => setStatusFilter(value)}
              className={cn(
                "shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors",
                statusFilter === value
                  ? "bg-blue-600 text-white"
                  : "border border-border bg-background text-muted-foreground hover:text-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="fs-card py-16 text-center">
          <Package className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
          <p className="text-sm font-semibold text-foreground">
            {isFr ? "Aucune commande trouvée." : "No orders found."}
          </p>
        </div>
      ) : (
        <>
          {/* Mobile Cards */}
          <div className="space-y-3 md:hidden">
            {filtered.map((order) => (
              <Link
                key={order.id}
                href={`/${locale}/orders/${order.id}`}
                className="fs-card block space-y-3 p-4 transition-colors hover:border-blue-400"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-sm font-bold text-foreground">
                      {order.id}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[order.status]}`}
                  >
                    {order.status === "completed" ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Clock className="h-3.5 w-3.5" />
                    )}
                    {statusLabel(order.status)}
                  </span>
                </div>
                <p className="text-sm font-medium text-foreground">
                  {isFr ? order.productFr : order.productEn}
                </p>
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <span className="text-base font-bold text-foreground">
                    {order.total.toLocaleString(isFr ? "fr-FR" : "en-US")}{" "}
                    {order.currency}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-sky-400">
                    {isFr ? "Détails" : "Details"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="fs-card hidden overflow-hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <th className="px-6 py-3.5">{isFr ? "Référence" : "Reference"}</th>
                    <th className="px-6 py-3.5">{isFr ? "Produit" : "Product"}</th>
                    <th className="px-6 py-3.5">Date</th>
                    <th className="px-6 py-3.5">{isFr ? "Statut" : "Status"}</th>
                    <th className="px-6 py-3.5 text-right">Total</th>
                    <th className="px-6 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {filtered.map((order) => (
                    <tr key={order.id} className="transition-colors hover:bg-muted/40">
                      <td className="px-6 py-4 font-mono font-semibold text-foreground">
                        {order.id}
                      </td>
                      <td className="px-6 py-4 font-medium text-foreground">
                        {isFr ? order.productFr : order.productEn}
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[order.status]}`}
                        >
                          {order.status === "completed" ? (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          ) : (
                            <Clock className="h-3.5 w-3.5" />
                          )}
                          {statusLabel(order.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-foreground">
                        {order.total.toLocaleString(isFr ? "fr-FR" : "en-US")}{" "}
                        {order.currency}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          href={`/${locale}/orders/${order.id}`}
                          className="font-semibold text-blue-600 hover:underline dark:text-sky-400"
                        >
                          {isFr ? "Voir les détails" : "View details"}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
