"use client";

/**
 * FLEX SHOP — Home page
 * Client component with framer-motion animations for a fluid, chic experience.
 */
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  Headphones,
  Flame,
  Gift,
  CreditCard,
  Gamepad2,
  Play,
} from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { ProductCard } from "@/components/ui/product-card";

const FEATURED_GAMES = [
  {
    slug: "free-fire",
    name: "Free Fire",
    nameEn: "Free Fire",
    description: "Diamants et cartes cadeaux pour Free Fire.",
    descriptionEn: "Diamonds and gift cards for Free Fire.",
    image: "https://images.unsplash.com/photo-1613304395313-50ef1e996f8f?w=600&h=800&fit=crop",
    category: "topUp",
    platform: "mobile",
  },
  {
    slug: "pubg-mobile",
    name: "PUBG Mobile",
    nameEn: "PUBG Mobile",
    description: "UC et recharges pour PUBG Mobile.",
    descriptionEn: "UC and top-ups for PUBG Mobile.",
    image: "https://images.unsplash.com/photo-1634884082795-c0e383e0dc91?w=600&h=800&fit=crop",
    category: "topUp",
    platform: "mobile",
  },
  {
    slug: "fortnite",
    name: "Fortnite",
    nameEn: "Fortnite",
    description: "V-Bucks et packs Fortnite.",
    descriptionEn: "V-Bucks and Fortnite packs.",
    image: "https://images.unsplash.com/photo-1585468144282-5b9da289966b?w=600&h=800&fit=crop",
    category: "gameKey",
    platform: "pc",
  },
  {
    slug: "call-of-duty",
    name: "Call of Duty",
    nameEn: "Call of Duty",
    description: "COD Points pour Warzone et Modern Warfare.",
    descriptionEn: "COD Points for Warzone and Modern Warfare.",
    image: "https://images.unsplash.com/photo-1602716118932-a9d2d797d924?w=600&h=800&fit=crop",
    category: "topUp",
    platform: "pc",
  },
];

const FEATURED_PRODUCTS = [
  {
    id: "1",
    name: "Free Fire - 319 Diamants",
    nameEn: "Free Fire - 319 Diamonds",
    price: 2500,
    currency: "XOF",
    image: "https://images.unsplash.com/photo-1613304395313-50ef1e996f8f?w=600&h=800&fit=crop",
    gameSlug: "free-fire",
    productSlug: "free-fire-319-diamonds",
    isPopular: true,
  },
  {
    id: "2",
    name: "PUBG Mobile - 600 UC",
    nameEn: "PUBG Mobile - 600 UC",
    price: 3500,
    currency: "XOF",
    image: "https://images.unsplash.com/photo-1634884082795-c0e383e0dc91?w=600&h=800&fit=crop",
    gameSlug: "pubg-mobile",
    productSlug: "pubg-mobile-600-uc",
  },
  {
    id: "3",
    name: "Fortnite - 1000 V-Bucks",
    nameEn: "Fortnite - 1000 V-Bucks",
    price: 4500,
    currency: "XOF",
    image: "https://images.unsplash.com/photo-1585468144282-5b9da289966b?w=600&h=800&fit=crop",
    gameSlug: "fortnite",
    productSlug: "fortnite-1000-vbucks",
  },
];

const FEATURES = [
  {
    icon: Zap,
    title: "Livraison instantanée",
    titleEn: "Instant delivery",
    description: "Recevez vos produits en quelques minutes après paiement.",
    descriptionEn: "Receive your products within minutes after payment.",
  },
  {
    icon: ShieldCheck,
    title: "Paiement sécurisé",
    titleEn: "Secure payment",
    description: "Paiements cryptés via Mobile Money et cartes bancaires.",
    descriptionEn: "Encrypted payments via Mobile Money and bank cards.",
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    titleEn: "24/7 Support",
    description: "Notre équipe vous assiste à tout moment.",
    descriptionEn: "Our team assists you at any time.",
  },
  {
    icon: Flame,
    title: "Meilleurs prix",
    titleEn: "Best prices",
    description: "Des tarifs compétitifs sur tous vos jeux préférés.",
    descriptionEn: "Competitive rates on all your favorite games.",
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function HomePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const [locale, setLocale] = useState<string>("fr");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    void (async () => {
      const { locale: resolved } = await params;
      setLocale(resolved);
    })();
  }, []);

  const t = useTranslations("common");

  if (!mounted) {
    return null;
  }

  return (
    <main className="flex-1 flex flex-col min-h-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-slate-100 pt-20 pb-12 px-4 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920&q=80')] opacity-12 blur-[50px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-transparent to-slate-900"></div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mx-auto lg:max-w-3xl"
          >
            <span className="fs-badge border border-orange-500/30 bg-orange-500/10 text-orange-400 dark:text-orange-300 mb-6 inline-block">
              {locale === "en" ? "New" : "Nouveau"}
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
              {locale === "en" ? "Your games," : "Tes jeux,"} <br />
              <span className="fs-gradient-text">instantanément.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              {locale === "en"
                ? "Diamants, V-Bucks, COD Points, cartes cadeaux et plus. Livraison instantanée, paiement sécurisé au Togo et en Afrique."
                : "Diamants, V-Bucks, COD Points, cartes cadeaux et plus. Livraison instantanée, paiement sécurisé au Togo et en Afrique."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/games"
                className="fs-btn-primary"
              >
                {t("games")} <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/catalogue"
                className="fs-btn-secondary"
              >
                {t("catalogue")}
              </Link>
            </div>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12 text-slate-400 border-t border-slate-800/50 pt-8"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium">Paiement 100% sécurisé</span>
            </div>
            <div className="flex items-center gap-3">
              <Play className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium">Livraison en moins de 5 min</span>
            </div>
            <div className="flex items-center gap-3">
              <Headphones className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium">Support 24/7</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {FEATURES.map((feature, idx) => (
              <motion.div
                key={feature.title}
                whileHover={{ y: -4 }}
                className="fs-card p-6"
              >
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-100 to-orange-200 text-orange-600 dark:from-orange-900/30 dark:to-orange-900/60 dark:text-orange-400 flex items-center justify-center mb-4 shadow-lg shadow-orange-200/30 dark:shadow-orange-500/20">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  {locale === "en" ? feature.titleEn : feature.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {locale === "en" ? feature.descriptionEn : feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Games */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                {locale === "en" ? "Featured games" : "Jeux en vedette"}
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Découvrez tous nos jeux disponibles
              </p>
            </div>
            <Link
              href="/games"
              className="text-sm font-medium text-orange-600 dark:text-orange-400 hover:text-orange-500 flex items-center gap-1.5 transition-colors"
            >
              {t("viewAll")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {FEATURED_GAMES.map((game) => (
              <Link
                key={game.slug}
                href={`/games/${game.slug}`}
                className="group relative block aspect-[3/4] rounded-2xl overflow-hidden border border-border bg-white dark:bg-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 fs-card-hover"
              >
                <div className="relative">
                  <img
                    src={game.image}
                    alt={game.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <div className="flex items-start gap-1 text-xs font-bold text-orange-100 mb-2 uppercase tracking-wider">
                      {game.category}
                    </div>
                    <h3 className="text-white font-bold text-xl mb-1">{game.name}</h3>
                    <p className="text-orange-100 text-sm line-clamp-2 opacity-90">
                      {locale === "en" ? game.descriptionEn : game.description}
                    </p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs font-bold text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/30 px-2.5 py-1 rounded-lg">
                    {game.platform}
                  </span>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-slate-50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                {locale === "en" ? "Popular products" : "Produits populaires"}
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Les produits les plus achetés du moment
              </p>
            </div>
            <Link
              href="/catalogue"
              className="text-sm font-medium text-orange-600 dark:text-orange-400 hover:text-orange-500 flex items-center gap-1.5 transition-colors"
            >
              {t("viewAll")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                productSlug={product.productSlug}
                locale={locale}
                isPopular={product.isPopular}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative overflow-hidden rounded-2xl p-8 md:p-12 text-center text-white bg-gradient-to-br from-orange-600 via-orange-700 to-orange-800 shadow-2xl shadow-orange-900/20"
          >
            <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0d7?w=1920&q=80')]"></div>
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                {locale === "en" ? "Join thousands of players" : "Rejoins des milliers de joueurs"}
              </h2>
              <p className="text-orange-100 mb-10 max-w-lg mx-auto text-lg">
                {locale === "en"
                  ? "Buy diamonds, V-Bucks, gift cards and more. Instant delivery, secure payment."
                  : "Achète des diamants, des V-Bucks, des cartes cadeaux et plus encore. Livraison instantanée, paiement sécurisé."}
              </p>
              <Link
                href="/auth/signup"
                className="fs-btn-primary text-white"
              >
                {locale === "en" ? "Create account" : "Créer un compte"} <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
