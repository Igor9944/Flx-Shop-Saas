"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ShoppingCart,
  Minus,
  Plus,
  CheckCircle2,
  AlertCircle,
  Mail,
  SearchCheck,
  LoaderCircle,
} from "lucide-react";
import { useCartStore } from "@/stores/cart";
import type { CatalogProduct } from "@/lib/catalog";
import { lookupPlayerAction, type LookupError } from "@/app/actions/lookup";
import { FREE_FIRE_REGIONS } from "@/lib/providers/lookup/freefire-regions";

interface AddToCartFormProps {
  product: CatalogProduct;
  locale: string;
  labels: {
    playerId: string;
    playerIdPlaceholder: string;
    username: string;
    usernamePlaceholder: string;
    server: string;
    serverPlaceholder: string;
    addToCart: string;
    lookup: {
      verify: string;
      verifying: string;
      regionHelp: string;
      confirmNickname: string;
      notFound: string;
      unsupportedRegion: string;
      invalidInput: string;
      authRequired: string;
      serviceUnavailable: string;
      failed: string;
    };
  };
}

export function AddToCartForm({ product, locale, labels }: AddToCartFormProps) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const isEn = locale === "en";
  const isEmailCode = product.deliveryType === "EMAIL_CODE";
  const isFreeFire = product.gameSlug === "free-fire" && !isEmailCode;

  const [playerId, setPlayerId] = useState("");
  const [gameUsername, setGameUsername] = useState("");
  const [server, setServer] = useState("");
  const [lookupIdentity, setLookupIdentity] = useState<{
    uid: string;
    region: string;
    nickname: string;
  } | null>(null);
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [deliveryEmail, setDeliveryEmail] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");

  function lookupErrorMessage(code: LookupError): string {
    switch (code) {
      case "INVALID_INPUT":
        return labels.lookup.invalidInput;
      case "AUTH_REQUIRED":
        return labels.lookup.authRequired;
      case "SERVICE_NOT_CONFIGURED":
        return labels.lookup.serviceUnavailable;
      case "PLAYER_NOT_FOUND":
        return labels.lookup.notFound;
      case "UNSUPPORTED_REGION":
        return labels.lookup.unsupportedRegion;
      default:
        return labels.lookup.failed;
    }
  }

  async function verifyPlayer() {
    setError("");
    setConfirmed(false);
    setLookupIdentity(null);

    if (playerId.trim().length < 4 || !/^\d{4,20}$/.test(playerId.trim())) {
      setError(labels.lookup.invalidInput);
      return;
    }
    if (!server) {
      setError(labels.lookup.unsupportedRegion);
      return;
    }

    setIsLookingUp(true);
    try {
      const result = await lookupPlayerAction({
        uid: playerId.trim(),
        gameSlug: "free-fire",
        region: server,
      });
      if (!result.success || !result.data) {
        setError(lookupErrorMessage(result.error ?? "PROVIDER_ERROR"));
        return;
      }

      setGameUsername(result.data.nickname);
      setLookupIdentity({
        uid: result.data.uid,
        region: result.data.server,
        nickname: result.data.nickname,
      });
    } catch {
      setError(labels.lookup.failed);
    } finally {
      setIsLookingUp(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (isEmailCode) {
      if (!deliveryEmail.trim() || !deliveryEmail.includes("@")) {
        setError(
          isEn
            ? "Please enter a valid delivery email."
            : "Veuillez saisir une adresse e-mail de livraison valide."
        );
        return;
      }
    } else {
      if (!playerId.trim() || playerId.trim().length < 4) {
        setError(
          isEn
            ? "Please enter a valid Player ID / UID (at least 4 characters)."
            : "Veuillez saisir un UID joueur valide (au moins 4 caractères)."
        );
        return;
      }
      const currentLookupMatches =
        !isFreeFire ||
        (lookupIdentity?.uid === playerId.trim() &&
          lookupIdentity.region === server);
      if (!confirmed || !currentLookupMatches) {
        setError(
          isEn
            ? isFreeFire
              ? "Verify the player ID and confirm the returned nickname before continuing."
              : "Please confirm that the player information belongs to you."
            : isFreeFire
              ? "Vérifiez l’ID joueur et confirmez le pseudo retourné avant de continuer."
              : "Veuillez confirmer que ces informations joueur vous appartiennent."
        );
        return;
      }
    }

    addItem({
      id: product.id,
      productId: product.id,
      name: isEn ? product.nameEn : product.name,
      price: product.price,
      currency: product.currency,
      image: product.image,
      gameSlug: product.gameSlug,
      productSlug: product.slug,
      quantity,
      playerId: isEmailCode ? deliveryEmail.trim() : playerId.trim(),
      gameUsername: isEmailCode ? "" : gameUsername.trim(),
      server: isEmailCode ? "" : server.trim(),
    });
    router.push(`/${locale}/checkout`);
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit} noValidate>
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {isEmailCode ? (
        <div>
          <label
            htmlFor="deliveryEmail"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            {isEn ? "Delivery email address" : "Adresse e-mail de réception"}
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="deliveryEmail"
              name="deliveryEmail"
              type="email"
              required
              value={deliveryEmail}
              onChange={(e) => setDeliveryEmail(e.target.value)}
              className="fs-input pl-10"
              placeholder="vous@example.com"
            />
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {isEn
              ? "In production, the code is encrypted and sent to your verified email."
              : "En production, le code est chiffré et envoyé à votre e-mail vérifié."}
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="playerId"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                {labels.playerId} <span className="text-red-500">*</span>
              </label>
              <input
                id="playerId"
                name="playerId"
                type="text"
                required
                disabled={isLookingUp}
                value={playerId}
                onChange={(e) => {
                  setPlayerId(e.target.value);
                  setConfirmed(false);
                  setLookupIdentity(null);
                  setError("");
                  if (isFreeFire) setGameUsername("");
                }}
                className="fs-input font-mono"
                placeholder={labels.playerIdPlaceholder}
              />
            </div>

            {!isFreeFire && (
              <div>
                <label
                  htmlFor="gameUsername"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  {labels.username}
                </label>
                <input
                  id="gameUsername"
                  name="gameUsername"
                  type="text"
                  value={gameUsername}
                  onChange={(e) => setGameUsername(e.target.value)}
                  className="fs-input"
                  placeholder={labels.usernamePlaceholder}
                />
              </div>
            )}
          </div>

          {isFreeFire ? (
            <>
              <div>
                <label
                  htmlFor="server"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  {isEn ? "Free Fire account region" : "Région du compte Free Fire"}{" "}
                  <span className="text-red-500">*</span>
                </label>
                <select
                  id="server"
                  name="server"
                  required
                  disabled={isLookingUp}
                  value={server}
                  onChange={(e) => {
                    setServer(e.target.value);
                    setConfirmed(false);
                    setLookupIdentity(null);
                    setGameUsername("");
                    setError("");
                  }}
                  className="fs-input"
                >
                  <option value="">{labels.serverPlaceholder}</option>
                  {FREE_FIRE_REGIONS.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  {labels.lookup.regionHelp}
                </p>
              </div>

              {playerId.trim() && (
                <button
                  type="button"
                  onClick={verifyPlayer}
                  disabled={isLookingUp || !server}
                  className="fs-btn-secondary w-full py-3"
                >
                  {isLookingUp ? (
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                  ) : (
                    <SearchCheck className="h-4 w-4" />
                  )}
                  {isLookingUp ? labels.lookup.verifying : labels.lookup.verify}
                </button>
              )}

              {lookupIdentity && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-sm text-emerald-900 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-200"
                >
                  <span className="font-semibold">{labels.username}: </span>
                  <span>{lookupIdentity.nickname}</span>
                </div>
              )}
            </>
          ) : (
            <div>
              <label
                htmlFor="server"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                {labels.server}{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  ({isEn ? "optional" : "optionnel"})
                </span>
              </label>
              <input
                id="server"
                name="server"
                type="text"
                value={server}
                onChange={(e) => setServer(e.target.value)}
                className="fs-input"
                placeholder={labels.serverPlaceholder}
              />
            </div>
          )}

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 text-sm transition-colors hover:bg-blue-50 dark:border-blue-500/25 dark:bg-blue-500/10">
            <input
              type="checkbox"
              checked={confirmed}
              disabled={isFreeFire && !lookupIdentity}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-blue-400 text-blue-600 focus:ring-blue-500"
            />
            <span className="space-y-0.5">
              <span className="flex items-center gap-1.5 font-semibold text-foreground">
                <CheckCircle2 className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                {isEn
                  ? isFreeFire
                    ? labels.lookup.confirmNickname
                    : "I confirm this UID belongs to my account"
                  : isFreeFire
                    ? labels.lookup.confirmNickname
                    : "Je confirme que cet UID correspond à mon compte"}
              </span>
              <span className="block text-xs text-muted-foreground">
                {isFreeFire
                  ? isEn
                    ? "Confirm only if the nickname above is the account you intend to top up."
                    : "Confirmez uniquement si le pseudo affiché est bien celui du compte à recharger."
                  : isEn
                    ? "Confirm that the UID is correct before continuing."
                    : "Confirmez que l’UID est correct avant de continuer."}
              </span>
            </span>
          </label>
        </>
      )}

      {/* Quantity & Total Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-muted/40 p-3.5">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-foreground">
            {isEn ? "Quantity" : "Quantité"}
          </span>
          <div className="inline-flex items-center rounded-xl border border-border bg-card">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label={isEn ? "Decrease quantity" : "Réduire la quantité"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-l-xl hover:bg-muted"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-8 text-center text-sm font-bold text-foreground">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(20, q + 1))}
              aria-label={isEn ? "Increase quantity" : "Augmenter la quantité"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-r-xl hover:bg-muted"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
            {isEn ? "Indicative total" : "Total indicatif"}
          </p>
          <p className="text-lg font-bold text-foreground">
            {(product.price * quantity).toLocaleString(isEn ? "en-US" : "fr-FR")}{" "}
            {product.currency}
          </p>
        </div>
      </div>

      <button
        type="submit"
        disabled={isFreeFire && (!lookupIdentity || !confirmed)}
        className="fs-btn-primary w-full py-3.5 text-base disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ShoppingCart className="h-5 w-5" />
        {labels.addToCart}
      </button>
    </form>
  );
}
