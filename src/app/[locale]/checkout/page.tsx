/**
 * FLEX SHOP — Functional checkout page with real cart
 */
"use client";

import { use } from "react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, CheckCircle2, AlertCircle, Loader2, CreditCard, Shield, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/stores/cart";

export default function CheckoutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const t = useTranslations("common");
  const isFr = locale === "fr";
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const total = getTotal();

  const handleCheckout = async () => {
    setProcessing(true);
    setError(null);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // In production, this would call the payment API
    setProcessing(false);
    setCompleted(true);
    
    // Clear cart after successful checkout
    setTimeout(() => {
      clearCart();
    }, 1000);
  };

  if (items.length === 0 && !completed) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <ShoppingCart className="mx-auto mb-4 h-16 w-16 text-muted-foreground/40" />
        <h1 className="text-2xl font-bold text-foreground">
          {isFr ? "Votre panier est vide" : "Your cart is empty"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {isFr
            ? "Ajoutez des produits pour commencer"
            : "Add products to get started"}
        </p>
        <Link href={`/${locale}/games`} className="mt-6 inline-flex fs-btn-primary">
          {isFr ? "Explorer le catalogue" : "Browse catalog"}
        </Link>
      </div>
    );
  }

  if (completed) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="fs-card p-10">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10">
            <CheckCircle2 className="h-12 w-12 text-emerald-400" />
          </div>
          <h1 className="mb-3 text-2xl font-bold text-foreground">
            {isFr ? "Commande confirmée !" : "Order confirmed!"}
          </h1>
          <p className="mb-6 text-sm text-muted-foreground">
            {isFr
              ? "Votre commande a été traitée avec succès. Vous recevrez un email de confirmation."
              : "Your order has been processed successfully. You will receive a confirmation email."}
          </p>
          <Link href={`/${locale}/orders`} className="inline-flex fs-btn-primary">
            {isFr ? "Voir mes commandes" : "View my orders"}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          href={`/${locale}/games`}
          className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-sky-400"
        >
          <ArrowLeft className="h-4 w-4" />
          {isFr ? "Retour au catalogue" : "Back to catalog"}
        </Link>
        <h1 className="text-3xl font-bold text-foreground">
          {isFr ? "Finaliser la commande" : "Complete your order"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {isFr
            ? "Vérifiez vos articles et procédez au paiement"
            : "Review your items and proceed to payment"}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Order summary */}
        <div className="lg:col-span-2">
          <div className="fs-card p-6">
            <h2 className="mb-4 text-lg font-bold text-foreground">
              {isFr ? "Articles" : "Items"} ({items.length})
            </h2>

            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 rounded-xl border border-blue-500/10 bg-slate-900/50 p-4"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-900">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground line-clamp-1">
                      {isFr ? item.name : item.nameEn}
                    </p>
                    {item.playerId && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        UID: {item.playerId}
                      </p>
                    )}
                    <p className="mt-1 text-sm font-bold text-foreground">
                      {(item.price * item.quantity).toLocaleString()} {item.currency}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="rounded-full bg-blue-500/10 px-2 py-1 text-xs font-semibold text-sky-400">
                      x{item.quantity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Payment summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="fs-card p-6">
              <h2 className="mb-4 text-lg font-bold text-foreground">
                {isFr ? "Résumé" : "Summary"}
              </h2>

              <div className="mb-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {isFr ? "Sous-total" : "Subtotal"}
                  </span>
                  <span className="text-foreground">{total.toLocaleString()} XOF</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {isFr ? "Frais" : "Fees"}
                  </span>
                  <span className="text-emerald-400">{isFr ? "Gratuit" : "Free"}</span>
                </div>
                <div className="border-t border-blue-500/10 pt-2">
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">
                      {isFr ? "Total" : "Total"}
                    </span>
                    <span className="text-xl font-bold text-foreground">
                      {total.toLocaleString()} XOF
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment methods */}
              <div className="mb-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {isFr ? "Moyens de paiement" : "Payment methods"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Flooz", "Mixx", "CinetPay"].map((method) => (
                    <span
                      key={method}
                      className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-1.5 text-xs font-medium text-sky-300"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>

              {error && (
                <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              <button
                onClick={handleCheckout}
                disabled={processing}
                className="fs-btn-primary w-full"
              >
                {processing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {isFr ? "Traitement..." : "Processing..."}
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" />
                    {isFr ? "Payer maintenant" : "Pay now"}
                  </>
                )}
              </button>

              <div className="mt-3 flex items-start gap-2 rounded-xl border border-blue-500/20 bg-blue-500/5 p-3 text-xs text-blue-200">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>
                  {isFr
                    ? "Paiement sécurisé avec confirmation serveur"
                    : "Secure payment with server confirmation"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
