"use client";

import { use } from "react";
import { MotionConfig, motion } from "framer-motion";
import Link from "next/link";
import { useTranslations } from "next-intl";
import Image from "next/image";
import {
  ArrowRight,
  Search,
  Zap,
  ShieldCheck,
  Gift,
  KeyRound,
  Smartphone,
  Headphones,
  CheckCircle2,
  UserCheck,
} from "lucide-react";
import { ProductCard } from "@/components/ui/product-card";
import { CATALOG } from "@/lib/catalog";

const FEATURED_GAMES = CATALOG.slice(0, 4);
const FEATURED_PRODUCTS = CATALOG.flatMap((g) => g.products).filter((p) => p.popular);

export default function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const t = useTranslations("common");
  const isEn = locale === "en";

  const categories = [
    {
      icon: Zap,
      label: isEn ? "Direct top-ups" : "Recharges directes",
      desc: isEn ? "UID lookup before payment" : "Vérification UID avant paiement",
      href: `/${locale}/games`,
    },
    {
      icon: Gift,
      label: isEn ? "Gift cards & PINs" : "Cartes cadeaux & PIN",
      desc: isEn ? "Sent to verified email" : "Envoyés par e-mail vérifié",
      href: `/${locale}/games?category=Carte%20cadeau`,
    },
    {
      icon: KeyRound,
      label: isEn ? "Passes & bundles" : "Pass & bundles",
      desc: isEn ? "Memberships & season packs" : "Abonnements et packs de saison",
      href: `/${locale}/games`,
    },
    {
      icon: ShieldCheck,
      label: isEn ? "Transparent regions" : "Régions affichées",
      desc: isEn ? "No hidden restrictions" : "Compatibilité visible avant achat",
      href: `/${locale}/faq`,
    },
  ];

  const steps = [
    {
      num: "01",
      icon: Search,
      title: isEn ? "Choose your game & pack" : "Choisis ton jeu et ton pack",
      desc: isEn
        ? "Browse games with clear XOF pricing, platform and region details."
        : "Parcours le catalogue avec prix en XOF, plateforme et région affichés.",
    },
    {
      num: "02",
      icon: UserCheck,
      title: isEn ? "Verify your Player UID" : "Vérifie ton UID joueur",
      desc: isEn
        ? "Never share your game password. Confirm your nickname before paying."
        : "Aucun mot de passe de jeu demandé. Confirme ton pseudo avant de payer.",
    },
    {
      num: "03",
      icon: Smartphone,
      title: isEn ? "Pay via Mobile Money (planned)" : "Paiement Togo (en préparation)",
      desc: isEn
        ? "Flooz and Mixx by Yas planned first, with full server-side confirmation."
        : "Flooz et Mixx by Yas prévus en priorité, avec confirmation serveur sécurisée.",
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex flex-1 flex-col min-h-0">
        {/* Hero Section — Carbon Circuit Dark Theme matching brand logo */}
        <section className="fs-gradient-hero relative overflow-hidden border-b border-blue-500/15 px-4 py-12 text-slate-100 sm:py-20">
          <div className="fs-circuit-bg pointer-events-none absolute inset-0 opacity-70" />
          <div className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-blue-600/20 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-200 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                {isEn ? "Togo · West Africa · XOF" : "Togo · Afrique de l’Ouest · XOF"}
              </span>

              <h1 className="mx-auto mb-4 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                {isEn ? (
                  <>
                    Game top-ups & codes,{" "}
                    <span className="bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
                      fast & clear.
                    </span>
                  </>
                ) : (
                  <>
                    Tes recharges gaming,{" "}
                    <span className="bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
                      simples et rapides.
                    </span>
                  </>
                )}
              </h1>

              <p className="mx-auto mb-7 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {isEn
                  ? "Browse Free Fire, PUBG Mobile, Fortnite and more with indicative prices in XOF."
                  : "Explore Free Fire, PUBG Mobile, Fortnite et bien plus avec tarifs indicatifs en XOF."}
              </p>

              {/* Search Bar */}
              <form
                action={`/${locale}/games`}
                method="get"
                className="mx-auto flex max-w-2xl flex-col gap-2 rounded-2xl border border-white/15 bg-white/95 p-2 shadow-2xl shadow-blue-950/50 backdrop-blur sm:flex-row dark:bg-slate-900/95 dark:border-blue-500/25"
              >
                <label htmlFor="home-game-search" className="sr-only">
                  {isEn ? "Search games" : "Rechercher un jeu"}
                </label>
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    id="home-game-search"
                    name="search"
                    type="search"
                    placeholder={
                      isEn
                        ? "Search Free Fire, PUBG, Fortnite..."
                        : "Rechercher Free Fire, PUBG, Fortnite..."
                    }
                    className="h-12 w-full rounded-xl border-0 bg-transparent pl-11 pr-4 text-base text-slate-900 outline-none placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-100"
                  />
                </div>
                <button type="submit" className="fs-btn-primary min-h-12 px-7 text-sm">
                  {isEn ? "Explore" : "Rechercher"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              {/* Quick chips */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
                <span className="text-slate-400">
                  {isEn ? "Popular:" : "Populaires :"}
                </span>
                {FEATURED_GAMES.slice(0, 3).map((game) => (
                  <Link
                    key={game.slug}
                    href={`/${locale}/games/${game.slug}`}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-medium text-slate-100 transition-all hover:border-sky-400/60 hover:bg-blue-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    {isEn ? game.nameEn : game.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Category Quick Strip */}
        <section className="border-b border-border bg-card/70 px-4 py-5 sm:py-6">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.label}
                  href={cat.href}
                  className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-colors hover:border-border hover:bg-background sm:p-3"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/15 dark:text-sky-400 dark:group-hover:bg-blue-500 dark:group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">
                      {cat.label}
                    </p>
                    <p className="hidden text-xs text-muted-foreground sm:block">
                      {cat.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured Games */}
        <section className="px-4 py-10 sm:py-14">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {isEn ? "Featured games" : "Jeux en vedette"}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                  {isEn
                    ? "Pick a title to view available demo packs."
                    : "Sélectionne un jeu pour voir les packs de démonstration."}
                </p>
              </div>
              <Link
                href={`/${locale}/games`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-semibold text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-700 dark:text-sky-400 dark:hover:bg-blue-500/10"
              >
                {t("viewAll")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {FEATURED_GAMES.map((game, index) => (
                <Link
                  key={game.slug}
                  href={`/${locale}/games/${game.slug}`}
                  className="fs-card-hover group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-slate-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Image
                    src={game.image}
                    alt=""
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-transparent" />
                  <div className="absolute right-2.5 top-2.5">
                    <span className="rounded-full border border-white/15 bg-slate-950/70 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm sm:text-xs">
                      {game.platform}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-sky-300 sm:text-xs">
                      {isEn ? game.categoryEn : game.category}
                    </p>
                    <h3 className="text-base font-bold text-white sm:text-lg">
                      {isEn ? game.nameEn : game.name}
                    </h3>
                    <p className="mt-0.5 hidden text-xs text-slate-300 sm:line-clamp-1 sm:block">
                      {game.products.length > 0
                        ? `${game.products.length} ${isEn ? "demo packs" : "packs démo"}`
                        : isEn
                          ? "Coming soon"
                          : "Bientôt disponible"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="border-y border-border bg-muted/40 px-4 py-10 sm:py-14">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {isEn ? "Popular demo packs" : "Packs populaires (démo)"}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                  {isEn
                    ? "Example prices in XOF for testing the buying flow."
                    : "Tarifs indicatifs en XOF pour tester le parcours d’achat."}
                </p>
              </div>
              <Link
                href={`/${locale}/games`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-semibold text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-700 dark:text-sky-400 dark:hover:bg-blue-500/10"
              >
                {t("viewAll")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {FEATURED_PRODUCTS.map((product) => (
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
          </div>
        </section>

        {/* How it works */}
        <section className="px-4 py-10 sm:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                {isEn ? "Simple & transparent" : "Simple et transparent"}
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {isEn ? "How FLEX SHOP works" : "Comment fonctionne FLEX SHOP"}
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="fs-card relative p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/20">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-2xl font-bold text-muted-foreground/30">
                        {step.num}
                      </span>
                    </div>
                    <h3 className="mb-2 text-base font-bold text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Trust strip */}
            <div className="mt-8 grid gap-4 rounded-2xl border border-blue-200/70 bg-blue-50/70 p-6 sm:grid-cols-2 lg:grid-cols-3 dark:border-blue-500/20 dark:bg-blue-500/10">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-sky-400" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {isEn ? "No game passwords ever" : "Aucun mot de passe de jeu"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {isEn
                      ? "Only your Player ID / UID or email is requested."
                      : "Seuls ton UID ou e-mail sont nécessaires."}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-sky-400" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {isEn ? "Server-verified flow" : "Validation serveur prévue"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {isEn
                      ? "No delivery launched before payment confirmation."
                      : "Aucune livraison sans confirmation de paiement."}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Headphones className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-sky-400" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {isEn ? "Bilingual support FR/EN" : "Support bilingue FR/EN"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {isEn
                      ? "FAQ, ticket tracking and AI assistant (demo)."
                      : "FAQ, tickets et assistant IA (mode démo)."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
