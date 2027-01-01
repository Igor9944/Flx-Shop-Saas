"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gamepad2, Search, X, RotateCcw } from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const PLATFORMS = [
  { key: "", labelFr: "Toutes plateformes", labelEn: "All platforms" },
  { key: "mobile", labelFr: "Mobile", labelEn: "Mobile" },
  { key: "pc", labelFr: "PC", labelEn: "PC" },
  { key: "console", labelFr: "Console", labelEn: "Console" },
];

export function GamesCatalog({
  locale,
  initialQuery = "",
  initialCategory = "",
}: {
  locale: string;
  initialQuery?: string;
  initialCategory?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [platform, setPlatform] = useState("");
  const isEnglish = locale === "en";
  const categories = [...new Set(CATALOG.map((game) => game.category))];

  const games = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase(locale);
    return CATALOG.filter((game) => {
      const name = isEnglish ? game.nameEn : game.name;
      const description = isEnglish ? game.descriptionEn : game.description;
      const matchesQuery =
        !normalizedQuery ||
        `${name} ${description} ${game.developer} ${game.platform}`
          .toLocaleLowerCase(locale)
          .includes(normalizedQuery);
      const matchesCategory = !category || game.category === category;
      const matchesPlatform =
        !platform || game.platform.toLowerCase().includes(platform);
      return matchesQuery && matchesCategory && matchesPlatform;
    });
  }, [category, isEnglish, locale, platform, query]);

  const hasFilters = Boolean(query.trim() || category || platform);

  const resetFilters = () => {
    setQuery("");
    setCategory("");
    setPlatform("");
  };

  return (
    <div className="space-y-6">
      {/* Search + Filters */}
      <div className="fs-card p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label={isEnglish ? "Search games" : "Rechercher un jeu"}
              placeholder={
                isEnglish
                  ? "Search by game, publisher, platform..."
                  : "Rechercher un jeu, éditeur, plateforme..."
              }
              className="fs-input pl-10 pr-10"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={isEnglish ? "Clear search" : "Effacer la recherche"}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {PLATFORMS.map((item) => (
              <button
                key={item.key || "all"}
                type="button"
                onClick={() => setPlatform(item.key)}
                className={cn(
                  "shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors",
                  platform === item.key
                    ? "bg-blue-600 text-white shadow-sm"
                    : "border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {isEnglish ? item.labelEn : item.labelFr}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCategory("")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                !category
                  ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-sky-300 dark:ring-blue-500/30"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              {isEnglish ? "All categories" : "Toutes les catégories"}
            </button>
            {categories.map((item) => {
              const label = isEnglish
                ? (CATALOG.find((g) => g.category === item)?.categoryEn ?? item)
                : item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                    category === item
                      ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-sky-300 dark:ring-blue-500/30"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>
              <strong className="font-semibold text-foreground">{games.length}</strong>{" "}
              {isEnglish
                ? games.length === 1
                  ? "game"
                  : "games"
                : games.length === 1
                  ? "jeu"
                  : "jeux"}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline dark:text-sky-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {isEnglish ? "Reset" : "Réinitialiser"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {games.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {games.map((game, index) => (
            <GameCard
              key={game.slug}
              game={game}
              locale={locale}
              isEnglish={isEnglish}
              eagerImage={index < 2}
            />
          ))}
        </div>
      ) : (
        <div className="fs-card flex flex-col items-center justify-center px-6 py-16 text-center">
          <Gamepad2 className="mb-3 h-10 w-10 text-muted-foreground/50" />
          <p className="text-base font-semibold text-foreground">
            {isEnglish
              ? "No games match your filters."
              : "Aucun jeu ne correspond à vos filtres."}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {isEnglish
              ? "Try another keyword or clear your filters."
              : "Essayez un autre mot-clé ou réinitialisez les filtres."}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="fs-btn-secondary mt-5"
          >
            <RotateCcw className="h-4 w-4" />
            {isEnglish ? "Show all games" : "Voir tous les jeux"}
          </button>
        </div>
      )}
    </div>
  );
}

function GameCard({
  game,
  locale,
  isEnglish,
  eagerImage,
}: {
  game: (typeof CATALOG)[number];
  locale: string;
  isEnglish: boolean;
  eagerImage: boolean;
}) {
  return (
    <Link
      href={`/${locale}/games/${game.slug}`}
      className="fs-card fs-card-hover group flex h-full flex-col overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
        <Image
          src={game.image}
          alt=""
          fill
          loading={eagerImage ? "eager" : "lazy"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            <Gamepad2 className="h-3 w-3 text-sky-300" />
            {game.platform}
          </span>
          <span
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-semibold",
              game.products.length > 0
                ? "bg-blue-600/95 text-white"
                : "bg-white/90 text-slate-800"
            )}
          >
            {game.products.length === 0
              ? isEnglish
                ? "Coming soon"
                : "Bientôt"
              : isEnglish
                ? "Demo catalog"
                : "Catalogue démo"}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
          {isEnglish ? game.categoryEn : game.category} · {game.developer}
        </p>
        <h2 className="mb-1.5 text-lg font-bold text-foreground transition-colors group-hover:text-blue-600 dark:group-hover:text-sky-400">
          {isEnglish ? game.nameEn : game.name}
        </h2>
        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
          {isEnglish ? game.descriptionEn : game.description}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-border pt-3.5 text-sm font-medium">
          <span className="text-muted-foreground">
            {game.products.length}{" "}
            {isEnglish
              ? game.products.length === 1
                ? "product"
                : "products"
              : game.products.length === 1
                ? "produit"
                : "produits"}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-sky-400">
            {isEnglish ? "Open" : "Voir"}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
