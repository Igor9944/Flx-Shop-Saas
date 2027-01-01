/**
 * FLEX SHOP — Product detail page with real images and functional cart
 */
import { getTranslations } from "@/i18n/server";
import { getGameBySlug, getProductBySlug } from "@/lib/catalog";
import { AddToCartForm } from "@/components/checkout/add-to-cart-form";
import { CartSummary } from "@/components/checkout/cart-summary";
import { Zap, Mail, Clock, Globe, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export async function generateStaticParams() {
  const { CATALOG } = await import("@/lib/catalog");
  return CATALOG.flatMap((game) =>
    game.products.map((product) => ({
      locale: "fr",
      gameSlug: game.slug,
      productSlug: product.slug,
    }))
  ).concat(
    CATALOG.flatMap((game) =>
      game.products.map((product) => ({
        locale: "en",
        gameSlug: game.slug,
        productSlug: product.slug,
      }))
    )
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

  const game = getGameBySlug(gameSlug);
  const product = getProductBySlug(gameSlug, productSlug);

  if (!game || !product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground">
          {isFr ? "Produit non trouvé" : "Product not found"}
        </h1>
        <Link href={`/${locale}/games`} className="mt-4 inline-flex fs-btn-primary">
          {isFr ? "Retour au catalogue" : "Back to catalog"}
        </Link>
      </div>
    );
  }

  const deliveryIcon = product.deliveryType === "EMAIL_CODE" ? Mail : Zap;
  const DeliveryIcon = deliveryIcon;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href={`/${locale}`} className="hover:text-sky-400 transition-colors">
          {isFr ? "Accueil" : "Home"}
        </Link>
        <span>/</span>
        <Link href={`/${locale}/games`} className="hover:text-sky-400 transition-colors">
          {isFr ? "Jeux" : "Games"}
        </Link>
        <span>/</span>
        <Link href={`/${locale}/games/${gameSlug}`} className="hover:text-sky-400 transition-colors">
          {isFr ? game.name : game.nameEn}
        </Link>
        <span>/</span>
        <span className="text-foreground">{isFr ? product.name : product.nameEn}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Product details */}
        <div className="lg:col-span-2">
          <div className="fs-card overflow-hidden">
            {/* Product image */}
            <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
              <Image
                src={product.image}
                alt={isFr ? product.name : product.nameEn}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
              {product.popular && (
                <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-orange-500/30">
                  {isFr ? "Populaire" : "Popular"}
                </span>
              )}
            </div>

            {/* Product info */}
            <div className="p-6">
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                  {isFr ? game.category : game.categoryEn}
                </span>
                <span className="text-xs text-slate-500">•</span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                  <Globe className="h-3 w-3" />
                  {isFr ? product.region : product.regionEn}
                </span>
              </div>

              <h1 className="mb-3 text-2xl font-bold text-foreground sm:text-3xl">
                {isFr ? product.name : product.nameEn}
              </h1>

              <p className="mb-6 text-sm leading-relaxed text-slate-400">
                {isFr ? product.description : product.descriptionEn}
              </p>

              {/* Delivery info */}
              <div className="mb-6 grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-blue-500/10 bg-blue-500/5 p-3">
                  <DeliveryIcon className="h-5 w-5 text-sky-400" />
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {isFr ? "Livraison" : "Delivery"}
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {isFr ? product.delivery : product.deliveryEn}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-emerald-500/10 bg-emerald-500/5 p-3">
                  <Clock className="h-5 w-5 text-emerald-400" />
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {isFr ? "Temps" : "Time"}
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {isFr ? "Instantané" : "Instant"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Security badge */}
              <div className="flex items-start gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
                <Shield className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {isFr ? "Achat sécurisé" : "Secure purchase"}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {isFr
                      ? "Aucun mot de passe de jeu demandé. Confirmation serveur requise avant livraison."
                      : "No game password requested. Server confirmation required before delivery."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cart sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            {/* Price card */}
            <div className="fs-card p-6">
              <div className="mb-4">
                <p className="text-xs text-muted-foreground">
                  {isFr ? "Prix" : "Price"}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-foreground">
                    {product.price.toLocaleString()}
                  </span>
                  <span className="text-sm font-semibold text-slate-400">
                    {product.currency}
                  </span>
                </div>
              </div>

              <AddToCartForm product={product} locale={locale} />
            </div>

            {/* Cart summary */}
            <CartSummary locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}
