/**
 * FLEX SHOP — Game detail page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, Gamepad2, Tag, RefreshCw } from "lucide-react";

const GAME_DETAIL = {
  slug: "free-fire",
  name: "Free Fire",
  nameEn: "Free Fire",
  description:
    "Free Fire est un jeu de battle royale où vous affrontez 49 autres joueurs sur une île distante. Achetez des diamants pour débloquer des skins, des personnages et des avantages en jeu.",
  descriptionEn:
    "Free Fire is a battle royale game where you face off against 49 other players on a remote island. Buy diamonds to unlock skins, characters and in-game advantages.",
  image: "https://images.unsplash.com/photo-1613304395313-50ef1e996f8f?w=800&h=600&fit=crop",
  category: "Rechargement",
  categoryEn: "Top-up",
  platform: "Mobile",
  region: "Monde",
  releaseDate: "2017",
  developer: "Garena",
  publisher: "Garena",
  ageRating: "12+",
};

const PRODUCTS = [
  {
    id: "ff-1",
    name: "Free Fire - 319 Diamants",
    nameEn: "Free Fire - 319 Diamonds",
    price: 2500,
    currency: "XOF",
    image: "https://images.unsplash.com/photo-1613304395313-50ef1e996f8f?w=300&h=300&fit=crop",
    slug: "free-fire-319-diamonds",
    delivery: "Instantanée",
    deliveryEn: "Instant",
  },
  {
    id: "ff-2",
    name: "Free Fire - 520 Diamants",
    nameEn: "Free Fire - 520 Diamonds",
    price: 4000,
    currency: "XOF",
    image: "https://images.unsplash.com/photo-1613304395313-50ef1e996f8f?w=300&h=300&fit=crop",
    slug: "free-fire-520-diamonds",
    delivery: "Instantanée",
    deliveryEn: "Instant",
  },
  {
    id: "ff-3",
    name: "Free Fire - 1060 Diamants",
    nameEn: "Free Fire - 1060 Diamonds",
    price: 7500,
    currency: "XOF",
    image: "https://images.unsplash.com/photo-1613304395313-50ef1e996f8f?w=300&h=300&fit=crop",
    slug: "free-fire-1060-diamonds",
    delivery: "Instantanée",
    deliveryEn: "Instant",
  },
  {
    id: "ff-4",
    name: "Free Fire - 2180 Diamants",
    nameEn: "Free Fire - 2180 Diamonds",
    price: 15000,
    currency: "XOF",
    image: "https://images.unsplash.com/photo-1613304395313-50ef1e996f8f?w=300&h=300&fit=crop",
    slug: "free-fire-2180-diamonds",
    delivery: "Instantanée",
    deliveryEn: "Instant",
  },
];

export async function generateStaticParams() {
  return [
    { locale: "fr", gameSlug: "free-fire" },
    { locale: "en", gameSlug: "free-fire" },
  ];
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ locale: string; gameSlug: string }>;
}) {
  const { locale, gameSlug } = await params;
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
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          {isFr ? GAME_DETAIL.name : GAME_DETAIL.nameEn}
        </h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Game Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative aspect-video rounded-xl overflow-hidden border border-border shadow-sm">
            <img
              src={GAME_DETAIL.image}
              alt={GAME_DETAIL.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1 rounded-md bg-black/60 text-sm text-white font-medium">
              <Gamepad2 className="w-4 h-4" />
              <span>{GAME_DETAIL.platform}</span>
            </div>
          </div>

          <div className="prose dark:prose-invert max-w-none">
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {isFr ? GAME_DETAIL.description : GAME_DETAIL.descriptionEn}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
              Détails du jeu
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Tag className="w-5 h-5 text-slate-400" />
                <div>
                  <div className="text-xs text-slate-500">Catégorie</div>
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {isFr ? GAME_DETAIL.category : GAME_DETAIL.categoryEn}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Tag className="w-5 h-5 text-slate-400" />
                <div>
                  <div className="text-xs text-slate-500">Plateforme</div>
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {GAME_DETAIL.platform}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Tag className="w-5 h-5 text-slate-400" />
                <div>
                  <div className="text-xs text-slate-500">Région</div>
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {GAME_DETAIL.region}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Tag className="w-5 h-5 text-slate-400" />
                <div>
                  <div className="text-xs text-slate-500">Développeur</div>
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {GAME_DETAIL.developer}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm sticky top-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
              Produits disponibles
            </h2>
            <div className="space-y-4">
              {PRODUCTS.map((product) => (
                <Link
                  key={product.id}
                  href={`/games/${gameSlug}/${product.slug}`}
                  className="group flex items-center gap-3 p-3 rounded-lg border border-transparent hover:border-orange-200 hover:bg-orange-50 dark:hover:border-orange-900/20 dark:hover:bg-orange-900/10 transition-all"
                >
                  <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-border">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-tight group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                      {isFr ? product.name : product.nameEn}
                    </div>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {product.price}
                      </span>
                      <span className="text-xs text-slate-500">{product.currency}</span>
                    </div>
                    <div className="text-xs text-orange-600 dark:text-orange-400 font-medium mt-1">
                      {isFr ? product.delivery : product.deliveryEn}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-orange-500 transition-colors shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
