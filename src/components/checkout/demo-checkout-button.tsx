"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, FlaskConical } from "lucide-react";
import { useCartStore } from "@/stores/cart";
import { useDemoOrdersStore } from "@/stores/demo-orders";

export function DemoCheckoutButton({ locale }: { locale: string }) {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const createFromCart = useDemoOrdersStore((state) => state.createFromCart);
  const [selected, setSelected] = useState("Flooz");
  const isEn = locale === "en";

  if (items.length === 0) {
    return null;
  }

  function handleSimulate() {
    const order = createFromCart(items, selected);
    clearCart();
    router.push(`/${locale}/orders/${order.id}`);
  }

  return (
    <div className="fs-card space-y-3 border-dashed border-blue-300 bg-blue-50/40 p-5 dark:border-blue-500/30 dark:bg-blue-500/5">
      <div className="flex items-start gap-2.5">
        <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-sky-400" />
        <div>
          <h3 className="text-sm font-bold text-foreground">
            {isEn
              ? "Test the order flow (demo only)"
              : "Tester le parcours de commande (démo)"}
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {isEn
              ? "Creates a local demo order (no real payment, no delivery). Lets you preview order tracking & support tickets."
              : "Crée une commande fictive locale (aucun paiement, aucune livraison réelle) pour tester le suivi et le support."}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["Flooz", "Mixx by Yas"].map((method) => (
          <button
            key={method}
            type="button"
            onClick={() => setSelected(method)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              selected === method
                ? "bg-blue-600 text-white"
                : "border border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {method}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={handleSimulate}
        className="fs-btn-primary w-full py-3"
      >
        {isEn
          ? `Create demo order (${selected})`
          : `Créer une commande démo (${selected})`}
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
