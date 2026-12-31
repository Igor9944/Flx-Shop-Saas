/**
 * FLEX SHOP — Home page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, Zap, ShieldCheck, Headphones, Flame, Gift, CreditCard, Gamepad2 } from "lucide-react";

const FEATURED_GAMES = [
  {
    slug: "free-fire",
    name: "Free Fire",
    nameEn: "Free Fire",
    description: "Diamants et cartes cadeaux pour Free Fire.",
    descriptionEn: "Diamonds and gift cards for Free Fire.",
    image: "https://images.unsplash.com/photo-1613304395313-50ef1e996f8f?w=400&h=300&fit=crop",
    category: "topUp",
    platform: "mobile",
  },
  {
    slug: "pubg-mobile",
    name: "PUBG Mobile",
    nameEn: "PUBG Mobile",
    description: "UC et recharges pour PUBG Mobile.",
    descriptionEn: "UC and top-ups for PUBG Mobile.",
    image: "https://images.unsplash.com/photo-1634884082795-c0e383e0dc91?w=400&h=300&fit=crop",
    category: "topUp",
    platform: "mobile",
  },
  {
    slug: "fortnite",
    name: "Fortnite",
    nameEn: "Fortnite",
    description: "V-Bucks et packs Fortnite.",
    descriptionEn: "V-Bucks and Fortnite packs.",
    image: "https://images.unsplash.com/photo-1585468144282-5b9da289966b?w=400&h=300&fit=crop",
    category: "gameKey",
    platform: "pc",
  },
  {
    slug: "call-of-duty",
    name: "Call of Duty",
    nameEn: "Call of Duty",
    description: "COD Points pour Warzone et Modern Warfare.",
    descriptionEn: "COD Points for Warzone and Modern Warfare.",
    image: "https://images.unsplash.com/photo-1602716118932-a9d2d797d924?w=400&h=300&fit=crop",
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
    image: "https://images.unsplash.com/photo-1613304395313-50ef1e996f8f?w=300&h=300&fit=crop",
    gameSlug: "free-fire",
    productSlug: "free-fire-319-diamonds",
  },
  {
    id: "2",
    name: "PUBG Mobile - 600 UC",
    nameEn: "PUBG Mobile - 600 UC",
    price: 3500,
    currency: "XOF",
    image: "https://images.unsplash.com/photo-1634884082795-c0e383e0dc91?w=300&h=300&fit=crop",
    gameSlug: "pubg-mobile",
    productSlug: "pubg-mobile-600-uc",
  },
  {
    id: "3",
    name: "Fortnite - 1000 V-Bucks",
    nameEn: "Fortnite - 1000 V-Bucks",
    price: 4500,
    currency: "XOF",
    image: "https://images.unsplash.com/photo-1585468144282-5b9da289966b?w=300&h=300&fit=crop",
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

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);

  return (
    <main className="flex-1 flex flex-col min-h-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-slate-100 py-16 px-4 sm:py-24 lg:py-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920&q=80')] opacity-10 blur-sm"></div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mx-auto lg:max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              {t("home.title")}
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              {t("home.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/games"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg shadow-lg shadow-orange-500/30 transition-all transform hover:-translate-y-1"
              >
                {t("common.games")} <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/catalogue"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-slate-600 hover:bg-slate-800 text-white font-semibold rounded-lg transition-all"
              >
                {t("common.catalogue")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 px-4 bg-slate-50 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="bg-white p-6 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                {t("home.featuredGames")}
              </h2>
              <p className="text-slate-600">
                Découvrez tous nos jeux disponibles
              </p>
            </div>
            <Link href="/games" className="text-sm font-medium text-orange-600 hover:text-orange-500 flex items-center gap-1">
              {t("common.viewAll")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_GAMES.map((game) => (
              <Link
                key={game.slug}
                href={`/games/${game.slug}`}
                className="group relative block aspect-video rounded-xl overflow-hidden border border-border bg-white shadow-sm hover:shadow-md transition-all"
              >
                <img
                  src={game.image}
                  alt={game.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/absolute bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="flex items-start gap-1 text-xs text-orange-100 font-semibold mb-2 uppercase tracking-wider">
                    {game.category}
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-1">{game.name}</h3>
                  <p className="text-orange-200 text-sm line-clamp-2">{game.description}</p>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">
                    {game.platform}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                {t("home.featuredProducts")}
              </h2>
              <p className="text-slate-600">
                Les produits les plus populaires du moment
              </p>
            </div>
            <Link href="/catalogue" className="text-sm font-medium text-orange-600 hover:text-orange-500 flex items-center gap-1">
              {t("common.viewAll")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-orange-600 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0d7?w=1920&q=80')]"></div>
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4">Rejoignez des milliers de joueurs</h2>
              <p className="text-orange-100 mb-8 max-w-lg mx-auto">
                Achetez des diamants, des V-Bucks, des cartes cadeaux et bien plus encore.
                Livraison instantanée, paiement sécurisé.
              </p>
              <Link
                href="/auth/signup"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-orange-600 font-semibold rounded-lg hover:bg-orange-50 transition-colors"
              >
                {t("common.signup")} <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function ProductCard({ product }: { product: typeof FEATURED_PRODUCTS[number] }) {
  return (
    <div className="group relative block rounded-xl overflow-hidden border border-border bg-white shadow-sm hover:shadow-md transition-all">
      <div className="aspect-square overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 flex h-6 items-center gap-1 rounded-full bg-black/60 px-2 text-xs text-white">
          <CreditCard className="w-3 h-3" />
          <span>Mobile Money</span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1 text-xs text-orange-500 font-semibold mb-1">
            <Flame className="w-3 h-3" />
            <span>Populaire</span>
          </div>
        </div>
        <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2">{product.name}</h3>
        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-xl font-bold text-slate-900">{product.price}</span>
          <span className="text-sm font-medium text-slate-500">{product.currency}</span>
        </div>
        <Link
          href={`/games/${product.gameSlug}/${product.productSlug}`}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors"
        >
          Acheter <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
