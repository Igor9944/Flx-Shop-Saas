"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/stores/cart";

export function CartSummary({ locale }: { locale: string }) {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const isEnglish = locale === "en";
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="fs-card flex flex-col items-center p-8 text-center">
        <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400">
          <ShoppingBag className="h-6 w-6" />
        </span>
        <p className="text-base font-semibold text-foreground">
          {isEnglish ? "Your cart is empty." : "Votre panier est vide."}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {isEnglish
            ? "Explore the catalog to add a pack."
            : "Parcourez le catalogue pour ajouter un pack."}
        </p>
        <Link href={`/${locale}/games`} className="fs-btn-primary mt-5">
          {isEnglish ? "Browse games" : "Parcourir les jeux"}
        </Link>
      </div>
    );
  }

  return (
    <div className="fs-card space-y-4 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-foreground">
          {isEnglish ? "Cart summary" : "Récapitulatif"}
        </h2>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-medium text-muted-foreground transition-colors hover:text-red-600"
        >
          {isEnglish ? "Clear all" : "Vider"}
        </button>
      </div>

      <ul className="divide-y divide-border">
        {items.map((item) => (
          <li
            key={item.productId}
            className="flex flex-col gap-3 py-4 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              {item.image && (
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-border bg-slate-900">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="min-w-0 flex-1">
                {item.gameSlug && item.productSlug ? (
                  <Link
                    href={`/${locale}/games/${item.gameSlug}/${item.productSlug}`}
                    className="block truncate text-sm font-semibold text-foreground hover:text-blue-600 dark:hover:text-sky-400"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <p className="truncate text-sm font-semibold text-foreground">
                    {item.name}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  {item.price.toLocaleString(isEnglish ? "en-US" : "fr-FR")}{" "}
                  {item.currency}
                </p>
                {item.playerId && (
                  <p className="mt-0.5 break-all font-mono text-[11px] text-blue-600 dark:text-sky-400">
                    {item.playerId}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-1.5">
              <button
                type="button"
                aria-label={
                  isEnglish
                    ? `Decrease quantity of ${item.name}`
                    : `Réduire la quantité de ${item.name}`
                }
                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:bg-muted"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-6 text-center text-sm font-semibold">
                {item.quantity}
              </span>
              <button
                type="button"
                aria-label={
                  isEnglish
                    ? `Increase quantity of ${item.name}`
                    : `Augmenter la quantité de ${item.name}`
                }
                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:bg-muted"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label={
                  isEnglish ? `Remove ${item.name}` : `Retirer ${item.name}`
                }
                onClick={() => removeItem(item.productId)}
                className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="space-y-2 border-t border-border pt-4 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>{isEnglish ? "Fees" : "Frais"}</span>
          <span>{isEnglish ? "Calculated at launch" : "À confirmer"}</span>
        </div>
        <div className="flex justify-between text-base font-bold text-foreground">
          <span>{isEnglish ? "Indicative total" : "Total indicatif"}</span>
          <span className="text-blue-600 dark:text-sky-400">
            {total.toLocaleString(isEnglish ? "en-US" : "fr-FR")} XOF
          </span>
        </div>
      </div>
    </div>
  );
}
