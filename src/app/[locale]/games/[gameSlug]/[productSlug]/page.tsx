/**
 * FLEX SHOP — Product detail page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  Gamepad2,
  ShieldCheck,
  Clock,
  Zap,
  Mail,
  Lock,
} from "lucide-react";
import { notFound } from "next/navigation";
import { AddToCartForm } from "@/components/checkout/add-to-cart-form";
import { ProductCard } from "@/components/ui/product-card";
import { CATALOG, getGame, getProduct } from "@/lib/catalog";

export async function generateStaticParams() {
  return CATALOG.flatMap((game) =>
    game.products.flatMap((product) => [
      { locale: "fr", gameSlug: game.slug, productSlug: product.slug },
      { locale: "en", gameSlug: game.slug, productSlug: product.slug },
    ])
  );
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; gameSlug: string; productSlug: string }>;
}) {
  const { locale, gameSlug, productSlug } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";
  const game = getGame(gameSlug);
  const product = getProduct(gameSlug, productSlug);

  if (!game || !product) {
    notFound();
  }

  const relatedProducts = game.products
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
      >
        <Link
          href={`/${locale}/games`}
          className="inline-flex items-center gap-1 font-medium hover:text-foreground transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          {t("common.games")}
        </Link>
        <span>/</span>
        <Link
          href={`/${locale}/games/${product.gameSlug}`}
          className="hover:text-foreground transition-colors"
        >
          {isFr ? game.name : game.nameEn}
        </Link>
        <span>/</span>
        <span className="truncate font-semibold text-foreground">
          {isFr ? product.name : product.nameEn}
        </span>
      </nav>

      <section className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)] lg:gap-8">
        <div className="space-y-5">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-slate-950 shadow-sm">
            <Image
              src={product.image}
              alt={`${isFr ? game.name : game.nameEn} — ${isFr ? product.name : product.nameEn}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 bg-gradient-to-b from-slate-950/65 to-transparent p-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                <Gamepad2 className="h-3.5 w-3.5 text-sky-300" />
                {isFr ? game.name : game.nameEn}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                {product.deliveryType === "EMAIL_CODE" ? (
                  <Mail className="h-3.5 w-3.5 text-sky-300" />
                ) : (
                  <Zap className="h-3.5 w-3.5 text-sky-300" />
                )}
                {product.deliveryType === "EMAIL_CODE"
                  ? isFr
                    ? "Code e-mail"
                    : "Email code"
                  : isFr
                    ? "Recharge directe"
                    : "Direct top-up"}
              </span>
            </div>
          </div>

          <article className="fs-card p-5 sm:p-6">
            <h2 className="mb-2 text-lg font-bold text-foreground">
              {isFr ? `À propos de ${product.name}` : `About ${product.nameEn}`}
            </h2>
            <p className="text-sm leading-6 text-muted-foreground">
              {isFr ? product.description : product.descriptionEn}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="fs-badge bg-muted/50 text-xs text-muted-foreground">
                <Gamepad2 className="h-3.5 w-3.5" />
                {game.platform}
              </span>
              <span className="fs-badge bg-muted/50 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                {isFr ? product.delivery : product.deliveryEn}
              </span>
              <span className="fs-badge bg-emerald-50 text-xs text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                <Lock className="h-3.5 w-3.5" />
                {isFr ? "Sans mot de passe" : "No password"}
              </span>
            </div>
          </article>

          <article className="fs-card p-5 sm:p-6">
            <h2 className="mb-4 text-lg font-bold text-foreground">
              {isFr ? "Comment ça marche" : "How it works"}
            </h2>
            <ol className="grid gap-4 sm:grid-cols-3">
              {[
                isFr ? "Saisis ton UID joueur" : "Enter your player UID",
                isFr ? "Vérifie le compte" : "Verify the account",
                isFr ? "Confirme et ajoute au panier" : "Confirm and add to cart",
              ].map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-sm">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700 dark:bg-blue-500/15 dark:text-sky-300">
                    {index + 1}
                  </span>
                  <span className="pt-1 font-medium text-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </article>

          <div
            role="note"
            className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-blue-950 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-100"
          >
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-sky-400" />
            <p>
              {isFr
                ? "Produit de démonstration : aucun achat réel n’est traité. Le prix, le stock et le délai restent indicatifs."
                : "Demo product: no real purchase is processed. Price, stock, and delivery time are indicative."}
            </p>
          </div>
        </div>

        <div className="space-y-5 lg:sticky lg:top-24">
          <div className="fs-card p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-sky-300">
                {isFr ? product.category : product.categoryEn}
              </span>
              <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                {isFr ? game.region : game.regionEn}
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {isFr ? product.name : product.nameEn}
            </h1>

            <div className="my-4 flex items-baseline gap-2 border-b border-border pb-4">
              <span className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {product.price.toLocaleString(isFr ? "fr-FR" : "en-US")}
              </span>
              <span className="font-semibold text-muted-foreground">{product.currency}</span>
              <span className="ml-auto text-xs font-medium text-muted-foreground">
                {isFr ? "Prix indicatif" : "Indicative price"}
              </span>
            </div>

            <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>
                {isFr
                  ? `Livraison : ${product.delivery}`
                  : `Delivery: ${product.deliveryEn}`}
              </span>
            </div>

            <h2 className="mb-3 text-base font-bold text-foreground">
              {product.deliveryType === "EMAIL_CODE"
                ? isFr
                  ? "Informations de livraison"
                  : "Delivery details"
                : isFr
                  ? "Identification du compte joueur"
                  : "Player account identification"}
            </h2>
            <AddToCartForm
              product={product}
              locale={locale}
              labels={{
                playerId: t("checkout.playerId"),
                playerIdPlaceholder: t("checkout.playerIdPlaceholder"),
                username: t("checkout.gameUsername"),
                usernamePlaceholder: t("checkout.gameUsernamePlaceholder"),
                server: t("checkout.server"),
                serverPlaceholder: t("checkout.serverPlaceholder"),
                addToCart: t("common.addToCart"),
                lookup: {
                  verify: t("checkout.lookupVerify"),
                  verifying: t("checkout.lookupVerifying"),
                  regionHelp: t("checkout.lookupRegionHelp"),
                  confirmNickname: t("checkout.lookupConfirmNickname"),
                  notFound: t("checkout.lookupNotFound"),
                  unsupportedRegion: t("checkout.lookupUnsupportedRegion"),
                  invalidInput: t("checkout.lookupInvalidInput"),
                  authRequired: t("checkout.lookupAuthRequired"),
                  serviceUnavailable: t("checkout.lookupServiceUnavailable"),
                  failed: t("checkout.lookupFailed"),
                },
              }}
            />
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
            <p>
              {isFr
                ? "Ne partage jamais le mot de passe de ton compte de jeu. Seul l’UID est utilisé pour vérifier le compte."
                : "Never share your game account password. Only your UID is used to verify the account."}
            </p>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="mt-12 border-t border-border pt-8">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-sky-400">
                {isFr ? "À découvrir" : "Explore more"}
              </p>
              <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                {isFr ? `Autres offres ${game.name}` : `More ${game.nameEn} offers`}
              </h2>
            </div>
            <Link
              href={`/${locale}/games/${game.slug}`}
              className="hidden items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800 dark:text-sky-300 dark:hover:text-sky-200 sm:inline-flex"
            >
              {isFr ? "Voir tout" : "View all"}
              <ChevronLeft className="h-4 w-4 rotate-180" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard
                key={relatedProduct.id}
                id={relatedProduct.id}
                name={relatedProduct.name}
                nameEn={relatedProduct.nameEn}
                price={relatedProduct.price}
                currency={relatedProduct.currency}
                image={relatedProduct.image}
                gameSlug={relatedProduct.gameSlug}
                productSlug={relatedProduct.slug}
                locale={locale}
                isPopular={relatedProduct.popular}
                deliveryType={relatedProduct.deliveryType}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
