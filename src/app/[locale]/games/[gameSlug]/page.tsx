/**
 * FLEX SHOP — Game detail page with real images
 */
import { getTranslations } from "@/i18n/server";
import { getGameBySlug } from "@/lib/catalog";
import { ProductCard } from "@/components/ui/product-card";
import { Gamepad2, Globe, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export async function generateStaticParams() {
  const { CATALOG } = await import("@/lib/catalog");
  return CATALOG.flatMap((game) => [
    { locale: "fr", gameSlug: game.slug },
    { locale: "en", gameSlug: game.slug },
  ]);
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ locale: string; gameSlug: string }>;
}) {
  const { locale, gameSlug } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  const game = getGameBySlug(gameSlug);

  if (!game) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground">
          {isFr ? "Jeu non trouvé" : "Game not found"}
        </h1>
        <Link href={`/${locale}/games`} className="mt-4 inline-flex fs-btn-primary">
          {isFr ? "Retour au catalogue" : "Back to catalog"}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Game header */}
      <div className="mb-8 fs-card overflow-hidden">
        <div className="relative aspect-[3/1] w-full overflow-hidden bg-slate-900">
          <Image
            src={game.image}
            alt={isFr ? game.name : game.nameEn}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/30" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs text-sky-400">
              <Gamepad2 className="h-4 w-4" />
              <span className="font-semibold uppercase tracking-wider">
                {isFr ? game.category : game.categoryEn}
              </span>
            </div>
            <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              {isFr ? game.name : game.nameEn}
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              {isFr ? game.description : game.descriptionEn}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5" />
                {isFr ? game.region : game.regionEn}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5" />
                {game.platform}
              </span>
              <span className="text-slate-500">•</span>
              <span>{game.developer}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Products grid */}
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            {isFr ? "Produits disponibles" : "Available products"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {game.products.length} {isFr ? "produits" : "products"}
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {game.products.map((product, i) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            nameEn={product.nameEn}
            price={product.price}
            currency={product.currency}
            image={product.image}
            gameSlug={product.gameSlug}
            productSlug={product.slug}
            locale={locale}
            isPopular={product.popular}
            deliveryType={product.deliveryType}
          />
        ))}
      </div>

      {game.products.length === 0 && (
        <div className="fs-card flex flex-col items-center justify-center py-16 text-center">
          <Gamepad2 className="mb-4 h-16 w-16 text-muted-foreground/40" />
          <h2 className="text-lg font-bold text-foreground">
            {isFr ? "Aucun produit disponible" : "No products available"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {isFr
              ? "Les produits seront bientôt disponibles"
              : "Products coming soon"}
          </p>
        </div>
      )}
    </div>
  );
}
