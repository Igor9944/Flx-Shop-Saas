/**
 * FLEX SHOP — Game detail page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  Gamepad2,
  Globe,
  Building2,
  Tag,
  Zap,
  Mail,
} from "lucide-react";
import { notFound } from "next/navigation";
import { CATALOG, getGame } from "@/lib/catalog";

export async function generateStaticParams() {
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
  const game = getGame(gameSlug);

  if (!game) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
      >
        <Link
          href={`/${locale}/games`}
          className="inline-flex items-center gap-1 font-medium hover:text-foreground transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          {t("common.games")}
        </Link>
        <span>/</span>
        <span className="font-semibold text-foreground">
          {isFr ? game.name : game.nameEn}
        </span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Game Info */}
        <div className="space-y-6 lg:col-span-7">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-slate-900 shadow-sm">
            <Image
              src={game.image}
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
            <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              <Gamepad2 className="h-3.5 w-3.5 text-sky-300" />
              {game.platform}
            </div>
            <div className="absolute inset-x-5 bottom-5">
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-sky-300">
                {isFr ? game.category : game.categoryEn}
              </p>
              <h1 className="text-2xl font-bold text-white sm:text-4xl">
                {isFr ? game.name : game.nameEn}
              </h1>
            </div>
          </div>

          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {isFr ? game.description : game.descriptionEn}
          </p>

          <div className="fs-card p-6">
            <h2 className="mb-4 text-base font-bold text-foreground">
              {isFr ? "Informations clés" : "Key details"}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl bg-muted/60 p-3.5">
                <Tag className="h-5 w-5 shrink-0 text-blue-600 dark:text-sky-400" />
                <div>
                  <div className="text-xs text-muted-foreground">
                    {isFr ? "Catégorie" : "Category"}
                  </div>
                  <div className="text-sm font-semibold text-foreground">
                    {isFr ? game.category : game.categoryEn}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-muted/60 p-3.5">
                <Gamepad2 className="h-5 w-5 shrink-0 text-blue-600 dark:text-sky-400" />
                <div>
                  <div className="text-xs text-muted-foreground">
                    {isFr ? "Plateforme" : "Platform"}
                  </div>
                  <div className="text-sm font-semibold text-foreground">
                    {game.platform}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-muted/60 p-3.5">
                <Globe className="h-5 w-5 shrink-0 text-blue-600 dark:text-sky-400" />
                <div>
                  <div className="text-xs text-muted-foreground">
                    {isFr ? "Région" : "Region"}
                  </div>
                  <div className="text-sm font-semibold text-foreground">
                    {isFr ? game.region : game.regionEn}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-muted/60 p-3.5">
                <Building2 className="h-5 w-5 shrink-0 text-blue-600 dark:text-sky-400" />
                <div>
                  <div className="text-xs text-muted-foreground">
                    {isFr ? "Éditeur" : "Publisher"}
                  </div>
                  <div className="text-sm font-semibold text-foreground">
                    {game.developer}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Sidebar */}
        <div className="lg:col-span-5">
          <div className="fs-card sticky top-20 p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-foreground">
                {isFr ? "Packs disponibles" : "Available packs"}
              </h2>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-sky-300">
                {game.products.length}
              </span>
            </div>

            <div className="space-y-3">
              {game.products.map((product) => (
                <Link
                  key={product.id}
                  href={`/${locale}/games/${gameSlug}/${product.slug}`}
                  className="group flex items-center gap-3.5 rounded-xl border border-border bg-background p-3.5 transition-all hover:border-blue-400 hover:bg-blue-50/40 dark:hover:border-blue-500/40 dark:hover:bg-blue-500/10"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border bg-slate-900">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-blue-600 dark:group-hover:text-sky-400">
                      {isFr ? product.name : product.nameEn}
                    </div>
                    <div className="mt-1 flex items-baseline gap-1">
                      <span className="text-base font-bold text-foreground">
                        {product.price.toLocaleString(isFr ? "fr-FR" : "en-US")}
                      </span>
                      <span className="text-xs font-medium text-muted-foreground">
                        {product.currency}
                      </span>
                    </div>
                    <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 dark:text-sky-400">
                      {product.deliveryType === "EMAIL_CODE" ? (
                        <Mail className="h-3 w-3" />
                      ) : (
                        <Zap className="h-3 w-3" />
                      )}
                      {product.deliveryType === "EMAIL_CODE"
                        ? isFr
                          ? "Code par e-mail"
                          : "Email code"
                        : isFr
                          ? "Recharge directe UID"
                          : "Direct UID top-up"}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-sky-400" />
                </Link>
              ))}

              {game.products.length === 0 && (
                <div className="rounded-xl border border-dashed border-border bg-muted/50 p-6 text-center">
                  <p className="text-sm font-medium text-foreground">
                    {isFr ? "Packs bientôt disponibles" : "Packs coming soon"}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {isFr
                      ? "Aucun produit n’est encore publié pour ce jeu dans la démonstration."
                      : "No products are published yet for this game in the demo."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
