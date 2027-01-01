"use client";

import Link from "next/link";
import {
  ChevronLeft,
  CheckCircle2,
  Clock,
  CreditCard,
  Package,
  Mail,
  Printer,
  Headphones,
  AlertCircle,
} from "lucide-react";
import { useDemoOrdersStore } from "@/stores/demo-orders";

export function OrderDetailClient({
  locale,
  orderId,
}: {
  locale: string;
  orderId: string;
}) {
  const order = useDemoOrdersStore((state) =>
    state.orders.find((item) => item.id === orderId)
  );
  const isFr = locale === "fr";

  if (!order) {
    return (
      <div className="fs-card mx-auto max-w-lg p-10 text-center">
        <AlertCircle className="mx-auto mb-3 h-10 w-10 text-muted-foreground/60" />
        <h1 className="text-xl font-bold text-foreground">
          {isFr ? "Commande introuvable" : "Order not found"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {isFr
            ? `Aucune commande ne correspond à la référence ${orderId}.`
            : `No order matches reference ${orderId}.`}
        </p>
        <Link href={`/${locale}/orders`} className="fs-btn-primary mt-6">
          <ChevronLeft className="h-4 w-4" />
          {isFr ? "Retour aux commandes" : "Back to orders"}
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(order.createdAt).toLocaleString(
    isFr ? "fr-FR" : "en-US",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
  );

  const tracks = [
    {
      icon: CreditCard,
      label: isFr ? "Paiement" : "Payment",
      value:
        order.paymentStatus === "SUCCEEDED"
          ? isFr
            ? "Confirmé (démo)"
            : "Confirmed (demo)"
          : isFr
            ? "En attente"
            : "Pending",
      done: order.paymentStatus === "SUCCEEDED",
    },
    {
      icon: Package,
      label: isFr ? "Livraison" : "Fulfillment",
      value:
        order.fulfillmentStatus === "DELIVERED"
          ? isFr
            ? "Livrée (démo)"
            : "Delivered (demo)"
          : order.fulfillmentStatus === "PROCESSING"
            ? isFr
              ? "En traitement"
              : "Processing"
            : isFr
              ? "En file d'attente"
              : "Queued",
      done: order.fulfillmentStatus === "DELIVERED",
    },
    {
      icon: Mail,
      label: isFr ? "Notification e-mail" : "Email notification",
      value:
        order.emailStatus === "SENT"
          ? isFr
            ? "Envoyée (démo)"
            : "Sent (demo)"
          : isFr
            ? "En attente"
            : "Pending",
      done: order.emailStatus === "SENT",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
            {isFr ? "Détail de commande (démo)" : "Order details (demo)"}
          </p>
          <h1 className="mt-1 font-mono text-2xl font-bold text-foreground sm:text-3xl">
            {order.id}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{formattedDate}</p>
        </div>

        <div className="flex flex-wrap gap-2 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="fs-btn-secondary"
          >
            <Printer className="h-4 w-4" />
            {isFr ? "Imprimer le reçu" : "Print receipt"}
          </button>
          <Link
            href={`/${locale}/support/tickets?order=${encodeURIComponent(order.id)}`}
            className="fs-btn-primary"
          >
            <Headphones className="h-4 w-4" />
            {isFr ? "Ouvrir un ticket" : "Open ticket"}
          </Link>
        </div>
      </div>

      {/* Distinct status tracks (per Cahier des charges §16.3) */}
      <div className="grid gap-4 sm:grid-cols-3">
        {tracks.map((track) => {
          const Icon = track.icon;
          return (
            <div key={track.label} className="fs-card p-5">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400">
                  <Icon className="h-4 w-4" />
                </span>
                {track.done ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                ) : (
                  <Clock className="h-5 w-5 text-amber-500" />
                )}
              </div>
              <p className="mt-3 text-xs font-medium text-muted-foreground">
                {track.label}
              </p>
              <p className="mt-0.5 text-sm font-bold text-foreground">
                {track.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Snapshot table */}
      <div className="fs-card overflow-hidden">
        <div className="border-b border-border px-6 py-4">
          <h2 className="text-base font-bold text-foreground">
            {isFr ? "Récapitulatif figé (snapshot)" : "Immutable order snapshot"}
          </h2>
        </div>
        <div className="divide-y divide-border px-6">
          {order.items.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex flex-wrap items-start justify-between gap-4 py-4"
            >
              <div>
                <p className="font-semibold text-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {isFr ? "Quantité :" : "Qty:"} {item.quantity} ×{" "}
                  {item.unitPrice.toLocaleString(isFr ? "fr-FR" : "en-US")}{" "}
                  {order.currency}
                </p>
                {item.playerId && (
                  <p className="mt-1 font-mono text-xs text-blue-600 dark:text-sky-400">
                    UID / E-mail : {item.playerId}
                    {item.gameUsername ? ` · ${item.gameUsername}` : ""}
                    {item.server ? ` (${item.server})` : ""}
                  </p>
                )}
              </div>
              <p className="text-base font-bold text-foreground">
                {(item.unitPrice * item.quantity).toLocaleString(
                  isFr ? "fr-FR" : "en-US"
                )}{" "}
                {order.currency}
              </p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/40 px-6 py-4">
          <span className="text-xs text-muted-foreground">
            {isFr ? "Moyen :" : "Method:"}{" "}
            <strong className="text-foreground">{order.paymentMethod}</strong>
          </span>
          <span className="text-lg font-bold text-blue-600 dark:text-sky-400">
            {order.total.toLocaleString(isFr ? "fr-FR" : "en-US")} {order.currency}
          </span>
        </div>
      </div>

      <p className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-200">
        {isFr
          ? "Données de démonstration locales — aucun paiement ni aucune livraison réelle n'a été exécuté."
          : "Local demo data — no real payment or delivery has been executed."}
      </p>
    </div>
  );
}
