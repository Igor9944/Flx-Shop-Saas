export type DeliveryType =
  | "DIRECT_TOPUP"
  | "EMAIL_CODE"
  | "SUBSCRIPTION"
  | "PASS_OR_BUNDLE"
  | "GAME_KEY";

export interface CatalogProduct {
  id: string;
  gameSlug: string;
  slug: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  price: number;
  currency: string;
  image: string;
  category: string;
  categoryEn: string;
  region: string;
  regionEn: string;
  delivery: string;
  deliveryEn: string;
  deliveryType: DeliveryType;
  requiresUid?: boolean;
  popular?: boolean;
}

export interface CatalogGame {
  slug: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  image: string;
  category: string;
  categoryEn: string;
  platform: string;
  region: string;
  regionEn: string;
  developer: string;
  products: CatalogProduct[];
}

function product(
  gameSlug: string,
  slug: string,
  name: string,
  nameEn: string,
  price: number,
  image: string,
  description: string,
  descriptionEn: string,
  options?: {
    category?: string;
    categoryEn?: string;
    deliveryType?: DeliveryType;
    requiresUid?: boolean;
    popular?: boolean;
  }
): CatalogProduct {
  return {
    id: `${gameSlug}-${slug}`,
    gameSlug,
    slug,
    name,
    nameEn,
    description,
    descriptionEn,
    price,
    currency: "XOF",
    image,
    category: options?.category ?? "Recharge",
    categoryEn: options?.categoryEn ?? "Top-up",
    region: "À confirmer",
    regionEn: "To be confirmed",
    delivery: "À confirmer à la mise en service",
    deliveryEn: "To be confirmed at launch",
    deliveryType: options?.deliveryType ?? "DIRECT_TOPUP",
    requiresUid: options?.requiresUid ?? true,
    popular: options?.popular ?? false,
  };
}

export const CATALOG: CatalogGame[] = [
  {
    slug: "free-fire",
    name: "Free Fire",
    nameEn: "Free Fire",
    description: "Diamants et recharges directes Free Fire par UID joueur.",
    descriptionEn: "Free Fire diamonds and direct top-ups by player UID.",
    image: "/images/game-free-fire.svg",
    category: "Recharge",
    categoryEn: "Top-up",
    platform: "Mobile",
    region: "À confirmer",
    regionEn: "To be confirmed",
    developer: "Garena",
    products: [
      product(
        "free-fire",
        "free-fire-319-diamonds",
        "Free Fire - 319 Diamants",
        "Free Fire - 319 Diamonds",
        2500,
        "/images/game-free-fire.svg",
        "Recharge de 319 diamants Free Fire par UID (produit de démonstration).",
        "319 Free Fire diamonds top-up by UID (demo item).",
        { popular: true }
      ),
      product(
        "free-fire",
        "free-fire-520-diamonds",
        "Free Fire - 520 Diamants",
        "Free Fire - 520 Diamonds",
        4000,
        "/images/game-free-fire.svg",
        "Recharge de 520 diamants Free Fire par UID (produit de démonstration).",
        "520 Free Fire diamonds top-up by UID (demo item)."
      ),
      product(
        "free-fire",
        "free-fire-1060-diamonds",
        "Free Fire - 1060 Diamants",
        "Free Fire - 1060 Diamonds",
        7500,
        "/images/game-free-fire.svg",
        "Recharge de 1060 diamants Free Fire par UID (produit de démonstration).",
        "1060 Free Fire diamonds top-up by UID (demo item)."
      ),
      product(
        "free-fire",
        "free-fire-2180-diamonds",
        "Free Fire - 2180 Diamants",
        "Free Fire - 2180 Diamonds",
        15000,
        "/images/game-free-fire.svg",
        "Recharge de 2180 diamants Free Fire par UID (produit de démonstration).",
        "2180 Free Fire diamonds top-up by UID (demo item)."
      ),
    ],
  },
  {
    slug: "pubg-mobile",
    name: "PUBG Mobile",
    nameEn: "PUBG Mobile",
    description: "UC et packs saisonniers pour PUBG Mobile.",
    descriptionEn: "UC and seasonal packs for PUBG Mobile.",
    image: "/images/game-pubg.svg",
    category: "Recharge",
    categoryEn: "Top-up",
    platform: "Mobile",
    region: "À confirmer",
    regionEn: "To be confirmed",
    developer: "KRAFTON",
    products: [
      product(
        "pubg-mobile",
        "pubg-mobile-600-uc",
        "PUBG Mobile - 600 UC",
        "PUBG Mobile - 600 UC",
        3500,
        "/images/game-pubg.svg",
        "Recharge de 600 UC PUBG Mobile (produit de démonstration).",
        "600 PUBG Mobile UC top-up (demo item).",
        { popular: true }
      ),
    ],
  },
  {
    slug: "fortnite",
    name: "Fortnite",
    nameEn: "Fortnite",
    description: "V-Bucks et packs Fortnite, sous réserve de disponibilité régionale.",
    descriptionEn: "Fortnite V-Bucks and packs, subject to regional availability.",
    image: "/images/game-fortnite.svg",
    category: "Recharge",
    categoryEn: "Top-up",
    platform: "PC / Console",
    region: "À vérifier avant tout achat",
    regionEn: "Check before purchase",
    developer: "Epic Games",
    products: [
      product(
        "fortnite",
        "fortnite-1000-vbucks",
        "Fortnite - 1000 V-Bucks",
        "Fortnite - 1000 V-Bucks",
        4500,
        "/images/game-fortnite.svg",
        "Produit de démonstration. La région du compte Epic doit correspondre à celle du produit.",
        "Demo item. The Epic account region must match the product region.",
        { deliveryType: "EMAIL_CODE", requiresUid: false, popular: true }
      ),
    ],
  },
  {
    slug: "call-of-duty",
    name: "Call of Duty",
    nameEn: "Call of Duty",
    description: "COD Points pour Warzone, Modern Warfare et COD Mobile.",
    descriptionEn: "COD Points for Warzone, Modern Warfare and COD Mobile.",
    image: "/images/game-cod.svg",
    category: "Recharge",
    categoryEn: "Top-up",
    platform: "PC / Console",
    region: "À confirmer",
    regionEn: "To be confirmed",
    developer: "Activision",
    products: [],
  },
  {
    slug: "minecraft",
    name: "Minecraft",
    nameEn: "Minecraft",
    description: "Minecoins et cartes cadeaux numériques Minecraft.",
    descriptionEn: "Minecraft Minecoins and digital gift cards.",
    image: "/images/game-minecraft.svg",
    category: "Carte cadeau",
    categoryEn: "Gift card",
    platform: "PC / Mobile / Console",
    region: "À confirmer",
    regionEn: "To be confirmed",
    developer: "Mojang Studios",
    products: [],
  },
  {
    slug: "league-of-legends",
    name: "League of Legends",
    nameEn: "League of Legends",
    description: "Riot Points et cartes prépayées pour League of Legends.",
    descriptionEn: "Riot Points and prepaid cards for League of Legends.",
    image: "/images/game-lol.svg",
    category: "Recharge",
    categoryEn: "Top-up",
    platform: "PC",
    region: "À confirmer",
    regionEn: "To be confirmed",
    developer: "Riot Games",
    products: [],
  },
];

export function getGame(gameSlug: string): CatalogGame | undefined {
  return CATALOG.find((game) => game.slug === gameSlug);
}

export function getProduct(
  gameSlug: string,
  productSlug: string
): CatalogProduct | undefined {
  return getGame(gameSlug)?.products.find((item) => item.slug === productSlug);
}
