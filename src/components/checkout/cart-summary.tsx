/**
 * FLEX SHOP — Cart Summary Component
 */
"use client";

import { use } from "react";
import { useTranslations } from "next-intl";
import { Trash2, Minus, Plus, ShoppingCart, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/stores/cart";

export function CartSummary({ locale }: { locale: string }) {
  const t = useTranslations("common");
  const isFr = locale === "fr";
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="fs-card flex flex-col items-center justify-center py-16 text-center">
        <ShoppingCart className="mb-4 h-16 w-16 text-muted-foreground/40" />
        <h2 className="text-lg font-bold text-foreground">
          {isFr ? "Votre panier est vide" : "Your cart is empty"}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {isFr
            ? "Ajoutez des produits pour commencer"
            : "Add products to get started"}
        </p>
        <Link href={`/${locale}/games`} className="mt-4 fs-btn-primary">
          {isFr ? "Explorer le catalogue" : "Browse catalog"}
        </Link>
      </div>
    );
  }

  const total = getTotal();

  return (
    <div className="space-y-4">
      {/* Cart items */}
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="fs-card flex gap-4 p-4"
          >
            {/* Product image */}
            <Link
              href={`/${locale}/games/${item.gameSlug}/${item.productSlug}`}
              className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-900"
            >
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
              />
            </Link>

            {/* Product info */}
            <div className="flex-1 min-w-0">
              <Link
                href={`/${locale}/games/${item.gameSlug}/${item.productSlug}`}
                className="text-sm font-semibold text-foreground hover:text-sky-400 transition-colors line-clamp-1"
              >
                {isFr ? item.name : item.nameEn}
              </Link>
              {item.playerId && (
                <p className="mt-1 text-xs text-muted-foreground">
                  {isFr ? "UID:" : "UID:"} {item.playerId}
                </p>
              )}
              <p className="mt-1 text-lg font-bold text-foreground">
                {(item.price * item.quantity).toLocaleString()} {item.currency}
              </p>
            </div>

            {/* Quantity controls */}
            <div className="flex flex-col items-end justify-between">
              <button
                onClick={() => removeItem(item.id)}
                className="text-muted-foreground transition-colors hover:text-red-400"
                aria-label={isFr ? "Supprimer" : "Remove"}
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/5 p-1">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  className="flex h-6 w-6 items-center justify-center rounded text-slate-400 transition-colors hover:bg-blue-500/10 hover:text-white disabled:opacity-50"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="min-w-[20px] text-center text-sm font-semibold text-white">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="flex h-6 w-6 items-center justify-center rounded text-slate-400 transition-colors hover:bg-blue-500/10 hover:text-white"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Total and checkout */}
      <div className="fs-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{t("total")}</span>
          <span className="text-2xl font-bold text-foreground">
            {total.toLocaleString()} XOF
          </span>
        </div>
        <Link
          href={`/${locale}/checkout`}
          className="fs-btn-primary w-full"
        >
          {isFr ? "Passer au paiement" : "Proceed to checkout"}
          <ArrowRight className="h-4 w-4" />
        </Link>
        <button
          onClick={clearCart}
          className="mt-2 w-full text-xs text-muted-foreground transition-colors hover:text-red-400"
        >
          {isFr ? "Vider le panier" : "Clear cart"}
        </button>
      </div>
    </div>
  );
}
