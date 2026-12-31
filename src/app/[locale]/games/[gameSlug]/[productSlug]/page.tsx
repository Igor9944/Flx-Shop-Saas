/**
 * FLEX SHOP — Product detail page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, ShoppingCart, Gamepad2, ShieldCheck, Truck, Clock } from "lucide-react";

const PRODUCT = {
  id: "ff-1",
  gameSlug: "free-fire",
  productSlug: "free-fire-319-diamonds",
  name: "Free Fire - 319 Diamants",
  nameEn: "Free Fire - 319 Diamonds",
  description:
    "Rechargez votre compte Free Fire avec 319 diamants. Livraison instantanée après confirmation du paiement.",
  descriptionEn:
    "Top up your Free Fire account with 319 diamonds. Instant delivery after payment confirmation.",
  price: 2500,
  currency: "XOF",
  image: "https://images.unsplash.com/photo-1613304395313-50ef1e996f8f?w=800&h=600&fit=crop",
  category: "Rechargement",
  categoryEn: "Top-up",
  platform: "Mobile",
  region: "Monde",
  delivery: "Instantanée",
  deliveryEn: "Instant",
  stock: 999,
};

export async function generateStaticParams() {
  const productSlugs = [
    "free-fire-319-diamonds",
    "free-fire-520-diamonds",
    "free-fire-1060-diamonds",
    "free-fire-2180-diamonds",
  ];
  return productSlugs.flatMap((slug) => [
    { locale: "fr", gameSlug: "free-fire", productSlug: slug },
    { locale: "en", gameSlug: "free-fire", productSlug: slug },
  ]);
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; gameSlug: string; productSlug: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  return (
    <main className="flex-1 max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-2">
        <Link
          href="/games"
          className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          <ArrowRight className="w-4 h-4 mr-1 rotate-180" />
          {t("common.games")}
        </Link>
        <span className="text-sm text-slate-400">/</span>
        <Link
          href={`/games/${PRODUCT.gameSlug}`}
          className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          Free Fire
        </Link>
        <span className="text-sm text-slate-400">/</span>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          {isFr ? PRODUCT.name : PRODUCT.nameEn}
        </h1>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Product Image */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square rounded-xl overflow-hidden border border-border shadow-sm">
            <img
              src={PRODUCT.image}
              alt={PRODUCT.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-md bg-black/60 text-xs text-white font-medium">
              <Gamepad2 className="w-3 h-3" />
              <span>{PRODUCT.platform}</span>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-16 h-16 rounded-lg border border-border bg-slate-50 flex-shrink-0 hover:border-orange-500 transition-colors cursor-pointer"
              />
            ))}
          </div>
        </div>

        {/* Product Info & Purchase */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-1 text-xs text-orange-500 font-semibold mb-1">
              <span>{isFr ? PRODUCT.category : PRODUCT.categoryEn}</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              {isFr ? PRODUCT.name : PRODUCT.nameEn}
            </h1>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                {PRODUCT.price}
              </span>
              <span className="text-lg font-medium text-slate-500">{PRODUCT.currency}</span>
            </div>
            <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium border border-green-100">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span>En stock ({PRODUCT.stock} disponibles)</span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
              {t("catalog.description")}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {isFr ? PRODUCT.description : PRODUCT.descriptionEn}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
              Détails de livraison
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-slate-400" />
                <div>
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {t("checkout.delivery")}
                  </div>
                  <div className="text-sm text-slate-500">
                    {isFr ? PRODUCT.delivery : PRODUCT.deliveryEn}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-slate-400" />
                <div>
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    Paiement sécurisé
                  </div>
                  <div className="text-sm text-slate-500">
                    Confirmation serveur avant livraison
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-slate-400" />
                <div>
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    Livraison
                  </div>
                  <div className="text-sm text-slate-500">
                    Code délivré par email et dans votre compte
                  </div>
                </div>
              </div>
            </div>
          </div>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                {t("checkout.playerId")}
              </label>
              <input
                type="text"
                className="w-full px-3 py-2.5 text-base text-slate-900 bg-transparent border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                placeholder={t("checkout.playerIdPlaceholder")}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                {t("checkout.gameUsername")}
              </label>
              <input
                type="text"
                className="w-full px-3 py-2.5 text-base text-slate-900 bg-transparent border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                placeholder={t("checkout.gameUsernamePlaceholder")}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                {t("checkout.server")}
              </label>
              <select
                className="w-full px-3 py-2.5 text-base text-slate-900 bg-transparent border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
              >
                <option>{t("checkout.serverPlaceholder")}</option>
                <option>Serveur 1</option>
                <option>Serveur 2</option>
                <option>Serveur 3</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full flex justify-center py-4 px-6 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-orange-500 transition-colors"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {t("checkout.buyNow")}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
