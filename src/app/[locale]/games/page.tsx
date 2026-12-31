/**
 * FLEX SHOP — Games listing page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { Search, Filter, Gamepad2, ArrowRight } from "lucide-react";

const GAMES = [
  {
    slug: "free-fire",
    name: "Free Fire",
    nameEn: "Free Fire",
    description: "Diamants et cartes cadeaux pour Free Fire.",
    descriptionEn: "Diamonds and gift cards for Free Fire.",
    image: "https://images.unsplash.com/photo-1613304395313-50ef1e996f8f?w=400&h=300&fit=crop",
    category: "Rechargement",
    categoryEn: "Top-up",
    platform: "Mobile",
    productCount: 12,
  },
  {
    slug: "pubg-mobile",
    name: "PUBG Mobile",
    nameEn: "PUBG Mobile",
    description: "UC et recharges pour PUBG Mobile.",
    descriptionEn: "UC and top-ups for PUBG Mobile.",
    image: "https://images.unsplash.com/photo-1634884082795-c0e383e0dc91?w=400&h=300&fit=crop",
    category: "Rechargement",
    categoryEn: "Top-up",
    platform: "Mobile",
    productCount: 8,
  },
  {
    slug: "fortnite",
    name: "Fortnite",
    nameEn: "Fortnite",
    description: "V-Bucks et packs Fortnite.",
    descriptionEn: "V-Bucks and Fortnite packs.",
    image: "https://images.unsplash.com/photo-1585468144282-5b9da289966b?w=400&h=300&fit=crop",
    category: "Clé de jeu",
    categoryEn: "Game key",
    platform: "PC",
    productCount: 6,
  },
  {
    slug: "call-of-duty",
    name: "Call of Duty",
    nameEn: "Call of Duty",
    description: "COD Points pour Warzone et Modern Warfare.",
    descriptionEn: "COD Points for Warzone and Modern Warfare.",
    image: "https://images.unsplash.com/photo-1602716118932-a9d2d797d924?w=400&h=300&fit=crop",
    category: "Rechargement",
    categoryEn: "Top-up",
    platform: "PC/Console",
    productCount: 10,
  },
  {
    slug: "minecraft",
    name: "Minecraft",
    nameEn: "Minecraft",
    description: "Minecoins et cartes cadeaux Minecraft.",
    descriptionEn: "Minecoins and Minecraft gift cards.",
    image: "https://images.unsplash.com/photo-1616696237112-03e06f096692?w=400&h=300&fit=crop",
    category: "Clé de jeu",
    categoryEn: "Game key",
    platform: "PC/Mobile/Console",
    productCount: 5,
  },
  {
    slug: "league-of-legends",
    name: "League of Legends",
    nameEn: "League of Legends",
    description: "Riot Points pour League of Legends.",
    descriptionEn: "Riot Points for League of Legends.",
    image: "https://images.unsplash.com/photo-1542632182-7eb87861b2e7?w=400&h=300&fit=crop",
    category: "Rechargement",
    categoryEn: "Top-up",
    platform: "PC",
    productCount: 7,
  },
];

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function GamesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  return (
    <main className="flex-1 max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            {t("games.title")}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">{t("games.subtitle")}</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors">
            <Filter className="w-4 h-4" />
            {t("common.filter")}
          </button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={t("games.searchPlaceholder")}
              className="w-64 pl-9 pr-3 py-2 text-sm text-slate-900 border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100 transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {GAMES.map((game) => (
          <Link
            key={game.slug}
            href={`/games/${game.slug}`}
            className="group block rounded-xl overflow-hidden border border-border bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-all"
          >
            <div className="aspect-video relative overflow-hidden">
              <img
                src={game.image}
                alt={game.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 rounded-md bg-black/60 text-xs text-white font-medium">
                <Gamepad2 className="w-3 h-3" />
                <span>{game.platform}</span>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1 text-xs text-orange-500 font-semibold">
                  <span>{isFr ? game.category : game.categoryEn}</span>
                </div>
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-1 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                {isFr ? game.name : game.nameEn}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
                {isFr ? game.description : game.descriptionEn}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {game.productCount} produits
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-orange-500 transition-colors" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {GAMES.length === 0 && (
        <div className="text-center py-20">
          <p className="text-slate-500 dark:text-slate-400">{t("catalog.noGames")}</p>
        </div>
      )}
    </main>
  );
}
