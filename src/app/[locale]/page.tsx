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
  TrendingUp,
  Users,
  Gamepad2,
  Star,
  Sparkles,
  Globe,
  Clock,
  CreditCard,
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
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Gift,
      label: isEn ? "Gift cards & PINs" : "Cartes cadeaux & PIN",
      desc: isEn ? "Sent to verified email" : "Envoyés par e-mail vérifié",
      href: `/${locale}/games?category=Carte%20cadeau`,
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: KeyRound,
      label: isEn ? "Passes & bundles" : "Pass & bundles",
      desc: isEn ? "Memberships & season packs" : "Abonnements et packs de saison",
      href: `/${locale}/games`,
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: ShieldCheck,
      label: isEn ? "Transparent regions" : "Régions affichées",
      desc: isEn ? "No hidden restrictions" : "Compatibilité visible avant achat",
      href: `/${locale}/faq`,
      color: "from-emerald-500 to-teal-500",
    },
  ];

  const stats = [
    { icon: Gamepad2, value: "10+", label: isEn ? "Games" : "Jeux" },
    { icon: Users, value: "1000+", label: isEn ? "Happy players" : "Joueurs satisfaits" },
    { icon: TrendingUp, value: "24/7", label: isEn ? "Available" : "Disponible" },
    { icon: Globe, value: "XOF", label: isEn ? "Local currency" : "Devise locale" },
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
      icon: CreditCard,
      title: isEn ? "Pay via Mobile Money" : "Paiement Mobile Money",
      desc: isEn
        ? "Flooz and Mixx by Yas, with full server-side confirmation."
        : "Flooz et Mixx by Yas, avec confirmation serveur sécurisée.",
    },
    {
      num: "04",
      icon: Zap,
      title: isEn ? "Instant delivery" : "Livraison instantanée",
      desc: isEn
        ? "Receive your top-up or code within minutes."
        : "Reçois ta recharge ou ton code en quelques minutes.",
    },
  ];

  const testimonials = [
    {
      name: "Kodjo M.",
      location: "Lomé, Togo",
      text: isEn 
        ? "Super fast! Got my Free Fire diamonds in 2 minutes."
        : "Super rapide ! J'ai reçu mes diamants Free Fire en 2 minutes.",
      rating: 5,
    },
    {
      name: "Amina K.",
      location: "Cotonou, Bénin",
      text: isEn
        ? "Easy to use and secure. Love the UID verification."
        : "Facile à utiliser et sécurisé. J'adore la vérification UID.",
      rating: 5,
    },
    {
      name: "Jean-Paul D.",
      location: "Abidjan, Côte d'Ivoire",
      text: isEn
        ? "Best gaming marketplace in West Africa. Highly recommend!"
        : "Meilleure marketplace gaming d'Afrique de l'Ouest. Je recommande !",
      rating: 5,
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex flex-1 flex-col min-h-0">
        {/* Hero Section — Premium Gaming Design */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950/20 to-slate-950 px-4 py-16 text-white sm:py-24 lg:py-32">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="fs-circuit-bg absolute inset-0 opacity-40" />
            <div className="absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl fs-glow-pulse" />
            <div className="absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl fs-glow-pulse" style={{ animationDelay: "1.5s" }} />
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl fs-glow-pulse" style={{ animationDelay: "3s" }} />
          </div>

          {/* Top gradient line */}
          <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />

          <div className="relative z-10 mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center"
            >
              {/* Status badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300 backdrop-blur-sm shadow-lg shadow-blue-500/10"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400"></span>
                </span>
                {isEn ? "Togo · West Africa · XOF" : "Togo · Afrique de l'Ouest · XOF"}
              </motion.div>

              {/* Main heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="mx-auto mb-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl lg:leading-[1.1]"
              >
                {isEn ? (
                  <>
                    Game top-ups & codes,
                    <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                      fast & secure.
                    </span>
                  </>
                ) : (
                  <>
                    Tes recharges gaming,
                    <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                      simples et rapides.
                    </span>
                  </>
                )}
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
              >
                {isEn
                  ? "Browse Free Fire, PUBG Mobile, Fortnite and more with transparent pricing in XOF."
                  : "Explore Free Fire, PUBG Mobile, Fortnite et bien plus avec tarifs transparents en XOF."}
              </motion.p>

              {/* Search Bar — Premium */}
              <motion.form
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                action={`/${locale}/games`}
                method="get"
                className="mx-auto mb-6 flex max-w-2xl flex-col gap-2 rounded-2xl border border-blue-500/20 bg-slate-900/80 p-2 shadow-2xl shadow-blue-950/50 backdrop-blur-xl sm:flex-row"
              >
                <label htmlFor="home-game-search" className="sr-only">
                  {isEn ? "Search games" : "Rechercher un jeu"}
                </label>
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    id="home-game-search"
                    name="search"
                    type="search"
                    placeholder={
                      isEn
                        ? "Search Free Fire, PUBG, Fortnite..."
                        : "Rechercher Free Fire, PUBG, Fortnite..."
                    }
                    className="h-13 w-full rounded-xl border-0 bg-transparent pl-12 pr-4 text-base text-white outline-none placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-blue-500"
                  />
                </div>
                <button 
                  type="submit" 
                  className="group relative h-13 min-h-[52px] overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-8 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:shadow-xl hover:shadow-blue-600/40 active:scale-[0.98]"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isEn ? "Explore" : "Rechercher"}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="fs-shimmer absolute inset-0" />
                </button>
              </motion.form>

              {/* Quick chips */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="flex flex-wrap items-center justify-center gap-2 text-sm"
              >
                <span className="text-slate-500">
                  {isEn ? "Popular:" : "Populaires :"}
                </span>
                {FEATURED_GAMES.slice(0, 3).map((game, i) => (
                  <Link
                    key={game.slug}
                    href={`/${locale}/games/${game.slug}`}
                    className="group relative rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-1.5 font-medium text-sky-300 transition-all hover:border-sky-400/50 hover:bg-blue-500/15 hover:shadow-lg hover:shadow-blue-500/20"
                  >
                    {isEn ? game.nameEn : game.name}
                  </Link>
                ))}
              </motion.div>
            </motion.div>

            {/* Stats bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4"
            >
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="fs-card-premium rounded-2xl border border-blue-500/10 bg-slate-900/50 p-4 text-center backdrop-blur-sm"
                  >
                    <Icon className="mx-auto mb-2 h-6 w-6 text-sky-400" />
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-slate-400">{stat.label}</div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Bottom gradient fade */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </section>

        {/* Category Quick Strip — Premium Cards */}
        <section className="relative -mt-8 z-20 px-4 pb-16">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 lg:grid-cols-4">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={cat.href}
                    className="fs-card-premium group block rounded-2xl border border-blue-500/10 bg-slate-900/80 p-5 backdrop-blur-sm transition-all hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/10"
                  >
                    <div className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${cat.color} shadow-lg transition-transform group-hover:scale-110`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="mb-1 text-sm font-semibold text-white">
                      {cat.label}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {cat.desc}
                    </p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Featured Games */}
        <section className="px-4 py-16">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 flex items-end justify-between gap-4"
            >
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {isEn ? "Featured games" : "Jeux en vedette"}
                </h2>
                <p className="mt-2 text-base text-muted-foreground">
                  {isEn
                    ? "Pick a title to view available packs."
                    : "Sélectionne un jeu pour voir les packs disponibles."}
                </p>
              </div>
              <Link
                href={`/${locale}/games`}
                className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-600 transition-all hover:bg-blue-500/20 dark:text-sky-400"
              >
                {t("viewAll")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {FEATURED_GAMES.map((game, index) => (
                <motion.div
                  key={game.slug}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={`/${locale}/games/${game.slug}`}
                    className="fs-card-premium group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-blue-500/10 bg-slate-900"
                  >
                    <Image
                      src={game.image}
                      alt=""
                      fill
                      loading={index === 0 ? "eager" : "lazy"}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent transition-all group-hover:from-blue-950/90 group-hover:via-blue-950/30" />
                    
                    {/* Platform badge */}
                    <div className="absolute right-3 top-3">
                      <span className="rounded-full border border-blue-500/30 bg-slate-950/80 px-3 py-1 text-[10px] font-semibold text-sky-300 backdrop-blur-sm sm:text-xs">
                        {game.platform}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-sky-400 sm:text-xs">
                        {isEn ? game.categoryEn : game.category}
                      </p>
                      <h3 className="text-base font-bold text-white sm:text-lg">
                        {isEn ? game.nameEn : game.name}
                      </h3>
                      <p className="mt-1 hidden text-xs text-slate-400 sm:block">
                        {game.products.length > 0
                          ? `${game.products.length} ${isEn ? "packs" : "packs"}`
                          : isEn ? "Coming soon" : "Bientôt"}
                      </p>
                    </div>

                    {/* Hover glow */}
                    <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-blue-600/30 blur-3xl" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 text-center sm:hidden">
              <Link
                href={`/${locale}/games`}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-600 dark:text-sky-400"
              >
                {t("viewAll")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="border-y border-blue-500/10 bg-gradient-to-b from-slate-950/50 to-background px-4 py-16">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 flex items-end justify-between gap-4"
            >
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {isEn ? "Popular packs" : "Packs populaires"}
                </h2>
                <p className="mt-2 text-base text-muted-foreground">
                  {isEn
                    ? "Example prices in XOF for testing."
                    : "Tarifs indicatifs en XOF."}
                </p>
              </div>
              <Link
                href={`/${locale}/games`}
                className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-600 transition-all hover:bg-blue-500/20 dark:text-sky-400"
              >
                {t("viewAll")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {FEATURED_PRODUCTS.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ProductCard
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
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works — Premium Steps */}
        <section className="px-4 py-20">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 text-center"
            >
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-400">
                <Sparkles className="h-3.5 w-3.5" />
                {isEn ? "Simple & transparent" : "Simple et transparent"}
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {isEn ? "How FLEX SHOP works" : "Comment fonctionne FLEX SHOP"}
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
                {isEn
                  ? "Four simple steps to get your game top-up"
                  : "Quatre étapes simples pour obtenir ta recharge"}
              </p>
            </motion.div>

            <div className="relative grid gap-6 md:grid-cols-4">
              {/* Connection line */}
              <div className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent md:block" />

              {steps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="relative"
                  >
                    <div className="fs-card-premium relative rounded-2xl border border-blue-500/10 bg-slate-900/50 p-6 backdrop-blur-sm">
                      {/* Step number */}
                      <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 text-xs font-bold text-white shadow-lg shadow-blue-600/30">
                        {step.num}
                      </div>

                      <div className="mb-4 mt-2 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-sky-400">
                        <Icon className="h-6 w-6" />
                      </div>

                      <h3 className="mb-2 text-base font-bold text-foreground">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 grid gap-4 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-blue-500/5 p-6 sm:grid-cols-3"
            >
              {[
                {
                  icon: ShieldCheck,
                  title: isEn ? "No passwords ever" : "Aucun mot de passe",
                  desc: isEn ? "Only UID or email needed" : "Seuls UID ou e-mail requis",
                },
                {
                  icon: CheckCircle2,
                  title: isEn ? "Server verified" : "Validé serveur",
                  desc: isEn ? "Payment confirmation required" : "Confirmation paiement requise",
                },
                {
                  icon: Headphones,
                  title: isEn ? "24/7 Support" : "Support 24/7",
                  desc: isEn ? "FAQ, tickets & AI assistant" : "FAQ, tickets et IA",
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {item.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-y border-blue-500/10 bg-gradient-to-b from-background to-slate-950/50 px-4 py-16">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10 text-center"
            >
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {isEn ? "What players say" : "Ce que disent les joueurs"}
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                {isEn
                  ? "Trusted by gamers across West Africa"
                  : "La confiance des joueurs d'Afrique de l'Ouest"}
              </p>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((testimonial, i) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <div className="fs-card-premium rounded-2xl border border-blue-500/10 bg-slate-900/50 p-6 backdrop-blur-sm">
                    {/* Stars */}
                    <div className="mb-4 flex gap-1">
                      {[...Array(testimonial.rating)].map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="mb-4 text-sm leading-relaxed text-slate-300">
                      "{testimonial.text}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3 border-t border-blue-500/10 pt-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 text-sm font-bold text-white">
                        {testimonial.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {testimonial.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {testimonial.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative overflow-hidden px-4 py-20">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-cyan-600/10 to-blue-600/10" />
          <div className="fs-circuit-bg absolute inset-0 opacity-30" />
          
          <div className="relative mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {isEn ? "Ready to start?" : "Prêt à commencer ?"}
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
                {isEn
                  ? "Join thousands of gamers and get your top-ups instantly."
                  : "Rejoins des milliers de joueurs et obtiens tes recharges instantanément."}
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href={`/${locale}/games`}
                  className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-8 py-3 text-sm font-semibold text-white shadow-xl shadow-blue-600/30 transition-all hover:shadow-2xl hover:shadow-blue-600/40 active:scale-[0.98]"
                >
                  <Gamepad2 className="h-4 w-4" />
                  {isEn ? "Browse games" : "Explorer les jeux"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={`/${locale}/auth/signup`}
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/5 px-8 py-3 text-sm font-semibold text-blue-600 transition-all hover:bg-blue-500/10 dark:text-sky-400"
                >
                  {isEn ? "Create account" : "Créer un compte"}
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
