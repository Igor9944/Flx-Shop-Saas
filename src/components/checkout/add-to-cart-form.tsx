/**
 * FLEX SHOP — Add to Cart Form with UID verification
 */
"use client";

import { use } from "react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ShoppingCart, User, CheckCircle2, AlertCircle, Loader2, Shield } from "lucide-react";
import { useCartStore } from "@/stores/cart";
import type { CatalogProduct } from "@/lib/catalog";

export function AddToCartForm({
  product,
  locale,
}: {
  product: CatalogProduct;
  locale: string;
}) {
  const t = useTranslations("common");
  const isFr = locale === "fr";
  const addItem = useCartStore((state) => state.addItem);
  const items = useCartStore((state) => state.items);
  
  const isInCart = items.some((item) => item.id === product.id);
  const cartQuantity = items.find((item) => item.id === product.id)?.quantity || 0;

  const [playerId, setPlayerId] = useState("");
  const [gameUsername, setGameUsername] = useState("");
  const [server, setServer] = useState("");
  const [verified, setVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const handleVerify = async () => {
    if (!playerId.trim()) {
      setError(isFr ? "L'ID joueur est requis" : "Player ID is required");
      return;
    }

    setVerifying(true);
    setError(null);

    // Simulate UID lookup (in production, this calls the real API)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock verification - in production this would call the lookup API
    if (playerId.length >= 6) {
      setVerified(true);
      setGameUsername(playerId); // Use playerId as username for demo
    } else {
      setError(isFr ? "ID joueur invalide" : "Invalid player ID");
    }

    setVerifying(false);
  };

  const handleAddToCart = () => {
    if (product.requiresUid && !verified) {
      setError(isFr ? "Vérifiez d'abord votre UID" : "Please verify your UID first");
      return;
    }

    addItem({
      id: product.id,
      gameSlug: product.gameSlug,
      productSlug: product.slug,
      name: product.name,
      nameEn: product.nameEn,
      price: product.price,
      currency: product.currency,
      image: product.image,
      playerId: product.requiresUid ? playerId : undefined,
      gameUsername: product.requiresUid ? gameUsername : undefined,
      server: product.requiresUid ? server : undefined,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Player ID Verification (if required) */}
      {product.requiresUid && (
        <div className="fs-card p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
            <User className="h-4 w-4 text-sky-400" />
            {isFr ? "Informations joueur" : "Player information"}
          </h3>

          <div className="space-y-3">
            <div>
              <label htmlFor="playerId" className="mb-1 block text-xs font-medium text-muted-foreground">
                {isFr ? "ID Joueur (UID)" : "Player ID (UID)"} *
              </label>
              <input
                id="playerId"
                type="text"
                value={playerId}
                onChange={(e) => {
                  setPlayerId(e.target.value);
                  setVerified(false);
                  setError(null);
                }}
                placeholder={isFr ? "Entrez votre UID" : "Enter your UID"}
                className="fs-input"
              />
            </div>

            {server && (
              <div>
                <label htmlFor="server" className="mb-1 block text-xs font-medium text-muted-foreground">
                  {isFr ? "Serveur" : "Server"}
                </label>
                <input
                  id="server"
                  type="text"
                  value={server}
                  onChange={(e) => setServer(e.target.value)}
                  placeholder={isFr ? "Ex: Europe, Asia" : "e.g., Europe, Asia"}
                  className="fs-input"
                />
              </div>
            )}

            <button
              type="button"
              onClick={handleVerify}
              disabled={verifying || !playerId.trim()}
              className="fs-btn-secondary w-full"
            >
              {verifying ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {isFr ? "Vérification..." : "Verifying..."}
                </>
              ) : verified ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {isFr ? "Vérifié" : "Verified"}
                </>
              ) : (
                <>
                  <User className="h-4 w-4" />
                  {isFr ? "Vérifier l'UID" : "Verify UID"}
                </>
              )}
            </button>

            {verified && (
              <div className="flex items-start gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-xs text-emerald-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <p className="font-semibold">{isFr ? "Joueur vérifié" : "Player verified"}</p>
                  <p className="text-emerald-300/80">
                    {isFr ? "UID:" : "UID:"} {playerId}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Add to Cart button */}
      <button
        onClick={handleAddToCart}
        disabled={product.requiresUid && !verified}
        className="fs-btn-primary w-full"
      >
        {added ? (
          <>
            <CheckCircle2 className="h-4 w-4" />
            {isFr ? "Ajouté au panier !" : "Added to cart!"}
          </>
        ) : isInCart ? (
          <>
            <ShoppingCart className="h-4 w-4" />
            {isFr ? "Ajouter encore" : "Add more"} ({cartQuantity})
          </>
        ) : (
          <>
            <ShoppingCart className="h-4 w-4" />
            {t("addToCart")}
          </>
        )}
      </button>

      {/* Security notice */}
      <div className="flex items-start gap-2 rounded-xl border border-blue-500/20 bg-blue-500/5 p-3 text-xs text-blue-200">
        <Shield className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
        <span>
          {isFr
            ? "Aucun mot de passe de jeu n'est demandé. Seul l'UID est nécessaire."
            : "No game password is requested. Only UID is needed."}
        </span>
      </div>
    </div>
  );
}
