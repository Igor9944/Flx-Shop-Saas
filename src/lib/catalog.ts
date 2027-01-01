/**
 * FLEX SHOP — Catalog with real product images
 */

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

// Real product images from the public/images/packs/ folder
export const CATALOG: CatalogGame[] = [
  {
    slug: "free-fire",
    name: "Free Fire",
    nameEn: "Free Fire",
    description: "Recharge de diamants Free Fire",
    descriptionEn: "Free Fire diamonds top-up",
    image: "/images/game-free-fire.svg",
    category: "Battle Royale",
    categoryEn: "Battle Royale",
    platform: "Mobile",
    region: "Global",
    regionEn: "Global",
    developer: "Garena",
    products: [
      {
        id: "free-fire-263-diamonds",
        gameSlug: "free-fire",
        slug: "263-diamonds",
        name: "263 Diamants",
        nameEn: "263 Diamonds",
        description: "263 diamants Free Fire + 53 bonus",
        descriptionEn: "263 Free Fire diamonds + 53 bonus",
        price: 3500,
        currency: "XOF",
        image: "/images/packs/ff-263-diamonds.webp",
        category: "Recharge",
        categoryEn: "Top-up",
        region: "Global",
        regionEn: "Global",
        delivery: "Recharge directe",
        deliveryEn: "Direct top-up",
        deliveryType: "DIRECT_TOPUP",
        requiresUid: true,
        popular: true,
      },
      {
        id: "free-fire-520-diamonds",
        gameSlug: "free-fire",
        slug: "520-diamonds",
        name: "520 Diamants",
        nameEn: "520 Diamonds",
        description: "520 diamants Free Fire",
        descriptionEn: "520 Free Fire diamonds",
        price: 6500,
        currency: "XOF",
        image: "/images/packs/ff-520-diamonds.webp",
        category: "Recharge",
        categoryEn: "Top-up",
        region: "Global",
        regionEn: "Global",
        delivery: "Recharge directe",
        deliveryEn: "Direct top-up",
        deliveryType: "DIRECT_TOPUP",
        requiresUid: true,
      },
      {
        id: "free-fire-5900-diamonds",
        gameSlug: "free-fire",
        slug: "5900-diamonds",
        name: "5 900 Diamants",
        nameEn: "5,900 Diamonds",
        description: "5900 diamants Free Fire",
        descriptionEn: "5,900 Free Fire diamonds",
        price: 75000,
        currency: "XOF",
        image: "/images/packs/ff-5900-diamonds.jpg",
        category: "Recharge",
        categoryEn: "Top-up",
        region: "Global",
        regionEn: "Global",
        delivery: "Recharge directe",
        deliveryEn: "Direct top-up",
        deliveryType: "DIRECT_TOPUP",
        requiresUid: true,
        popular: true,
      },
      {
        id: "free-fire-81300-diamonds",
        gameSlug: "free-fire",
        slug: "81300-diamonds",
        name: "81 300 Diamants",
        nameEn: "81,300 Diamonds",
        description: "40650 + 40650 bonus diamants",
        descriptionEn: "40,650 + 40,650 bonus diamonds",
        price: 950000,
        currency: "XOF",
        image: "/images/packs/ff-81300-diamonds.png",
        category: "Recharge",
        categoryEn: "Top-up",
        region: "Global",
        regionEn: "Global",
        delivery: "Recharge directe",
        deliveryEn: "Direct top-up",
        deliveryType: "DIRECT_TOPUP",
        requiresUid: true,
      },
    ],
  },
  {
    slug: "pubg-mobile",
    name: "PUBG Mobile",
    nameEn: "PUBG Mobile",
    description: "Recharge UC PUBG Mobile",
    descriptionEn: "PUBG Mobile UC top-up",
    image: "/images/game-pubg.svg",
    category: "Battle Royale",
    categoryEn: "Battle Royale",
    platform: "Mobile",
    region: "Global",
    regionEn: "Global",
    developer: "Tencent Games",
    products: [
      {
        id: "pubg-60-uc",
        gameSlug: "pubg-mobile",
        slug: "60-uc",
        name: "60 UC",
        nameEn: "60 UC",
        description: "60 Unknown Cash PUBG Mobile",
        descriptionEn: "60 Unknown Cash PUBG Mobile",
        price: 1500,
        currency: "XOF",
        image: "/images/packs/pubg-uc-topup.jpg",
        category: "Recharge",
        categoryEn: "Top-up",
        region: "Global",
        regionEn: "Global",
        delivery: "Recharge directe",
        deliveryEn: "Direct top-up",
        deliveryType: "DIRECT_TOPUP",
        requiresUid: true,
      },
      {
        id: "pubg-660-uc",
        gameSlug: "pubg-mobile",
        slug: "660-uc",
        name: "660 UC",
        nameEn: "660 UC",
        description: "600 + 60 UC bonus PUBG Mobile",
        descriptionEn: "600 + 60 bonus UC PUBG Mobile",
        price: 12000,
        currency: "XOF",
        image: "/images/packs/pubg-660-uc.jpg",
        category: "Recharge",
        categoryEn: "Top-up",
        region: "Global",
        regionEn: "Global",
        delivery: "Recharge directe",
        deliveryEn: "Direct top-up",
        deliveryType: "DIRECT_TOPUP",
        requiresUid: true,
        popular: true,
      },
    ],
  },
  {
    slug: "fortnite",
    name: "Fortnite",
    nameEn: "Fortnite",
    description: "Pack V-Bucks Fortnite",
    descriptionEn: "Fortnite V-Bucks pack",
    image: "/images/game-fortnite.svg",
    category: "Battle Royale",
    categoryEn: "Battle Royale",
    platform: "Multi",
    region: "Global",
    regionEn: "Global",
    developer: "Epic Games",
    products: [
      {
        id: "fortnite-1000-vbucks",
        gameSlug: "fortnite",
        slug: "1000-vbucks",
        name: "1000 V-Bucks",
        nameEn: "1,000 V-Bucks",
        description: "1000 V-Bucks Fortnite",
        descriptionEn: "1,000 V-Bucks Fortnite",
        price: 7500,
        currency: "XOF",
        image: "/images/packs/fortnite-vbucks.jpg",
        category: "Monnaie virtuelle",
        categoryEn: "Virtual currency",
        region: "Global",
        regionEn: "Global",
        delivery: "Code par email",
        deliveryEn: "Code by email",
        deliveryType: "EMAIL_CODE",
        requiresUid: false,
      },
      {
        id: "fortnite-2800-vbucks",
        gameSlug: "fortnite",
        slug: "2800-vbucks",
        name: "2800 V-Bucks",
        nameEn: "2,800 V-Bucks",
        description: "2800 V-Bucks Fortnite",
        descriptionEn: "2,800 V-Bucks Fortnite",
        price: 20000,
        currency: "XOF",
        image: "/images/packs/fortnite-vbucks-packs.jpg",
        category: "Monnaie virtuelle",
        categoryEn: "Virtual currency",
        region: "Global",
        regionEn: "Global",
        delivery: "Code par email",
        deliveryEn: "Code by email",
        deliveryType: "EMAIL_CODE",
        requiresUid: false,
        popular: true,
      },
    ],
  },
  {
    slug: "cod-mobile",
    name: "Call of Duty Mobile",
    nameEn: "Call of Duty Mobile",
    description: "CP Call of Duty Mobile",
    descriptionEn: "Call of Duty Mobile CP",
    image: "/images/game-cod.svg",
    category: "FPS",
    categoryEn: "FPS",
    platform: "Mobile",
    region: "Global",
    regionEn: "Global",
    developer: "Activision",
    products: [
      {
        id: "codm-80-cp",
        gameSlug: "cod-mobile",
        slug: "80-cp",
        name: "80 CP",
        nameEn: "80 CP",
        description: "80 COD Points Call of Duty Mobile",
        descriptionEn: "80 COD Points Call of Duty Mobile",
        price: 1500,
        currency: "XOF",
        image: "/images/packs/codm-cp.webp",
        category: "Recharge",
        categoryEn: "Top-up",
        region: "Global",
        regionEn: "Global",
        delivery: "Recharge directe",
        deliveryEn: "Direct top-up",
        deliveryType: "DIRECT_TOPUP",
        requiresUid: true,
      },
      {
        id: "codm-880-cp",
        gameSlug: "cod-mobile",
        slug: "880-cp",
        name: "880 CP",
        nameEn: "880 CP",
        description: "800 + 80 CP bonus COD Mobile",
        descriptionEn: "800 + 80 bonus CP COD Mobile",
        price: 15000,
        currency: "XOF",
        image: "/images/packs/codm-cp.webp",
        category: "Recharge",
        categoryEn: "Top-up",
        region: "Global",
        regionEn: "Global",
        delivery: "Recharge directe",
        deliveryEn: "Direct top-up",
        deliveryType: "DIRECT_TOPUP",
        requiresUid: true,
        popular: true,
      },
    ],
  },
  {
    slug: "minecraft",
    name: "Minecraft",
    nameEn: "Minecraft",
    description: "Minecoins Minecraft",
    descriptionEn: "Minecraft Minecoins",
    image: "/images/game-minecraft.svg",
    category: "Sandbox",
    categoryEn: "Sandbox",
    platform: "Multi",
    region: "Global",
    regionEn: "Global",
    developer: "Mojang",
    products: [
      {
        id: "minecraft-320-coins",
        gameSlug: "minecraft",
        slug: "320-coins",
        name: "320 Minecoins",
        nameEn: "320 Minecoins",
        description: "320 Minecoins Minecraft",
        descriptionEn: "320 Minecoins Minecraft",
        price: 3000,
        currency: "XOF",
        image: "/images/packs/minecraft-minecoins.jpg",
        category: "Monnaie virtuelle",
        categoryEn: "Virtual currency",
        region: "Global",
        regionEn: "Global",
        delivery: "Code par email",
        deliveryEn: "Code by email",
        deliveryType: "EMAIL_CODE",
        requiresUid: false,
      },
      {
        id: "minecraft-1720-coins",
        gameSlug: "minecraft",
        slug: "1720-coins",
        name: "1720 Minecoins",
        nameEn: "1,720 Minecoins",
        description: "1720 Minecoins Minecraft",
        descriptionEn: "1,720 Minecoins Minecraft",
        price: 15000,
        currency: "XOF",
        image: "/images/packs/minecraft-1720-coins.jpg",
        category: "Monnaie virtuelle",
        categoryEn: "Virtual currency",
        region: "Global",
        regionEn: "Global",
        delivery: "Code par email",
        deliveryEn: "Code by email",
        deliveryType: "EMAIL_CODE",
        requiresUid: false,
        popular: true,
      },
    ],
  },
  {
    slug: "roblox",
    name: "Roblox",
    nameEn: "Roblox",
    description: "Robux Roblox",
    descriptionEn: "Roblox Robux",
    image: "/images/game-roblox.svg",
    category: "Plateforme",
    categoryEn: "Platform",
    platform: "Multi",
    region: "Global",
    regionEn: "Global",
    developer: "Roblox Corp",
    products: [
      {
        id: "roblox-80-robux",
        gameSlug: "roblox",
        slug: "80-robux",
        name: "80 Robux",
        nameEn: "80 Robux",
        description: "80 Robux Roblox",
        descriptionEn: "80 Robux Roblox",
        price: 2000,
        currency: "XOF",
        image: "/images/packs/roblox-robux.jpg",
        category: "Monnaie virtuelle",
        categoryEn: "Virtual currency",
        region: "Global",
        regionEn: "Global",
        delivery: "Code par email",
        deliveryEn: "Code by email",
        deliveryType: "EMAIL_CODE",
        requiresUid: false,
      },
      {
        id: "roblox-800-robux",
        gameSlug: "roblox",
        slug: "800-robux",
        name: "800 Robux",
        nameEn: "800 Robux",
        description: "800 Robux Roblox",
        descriptionEn: "800 Robux Roblox",
        price: 18000,
        currency: "XOF",
        image: "/images/packs/roblox-robux.jpg",
        category: "Monnaie virtuelle",
        categoryEn: "Virtual currency",
        region: "Global",
        regionEn: "Global",
        delivery: "Code par email",
        deliveryEn: "Code by email",
        deliveryType: "EMAIL_CODE",
        requiresUid: false,
        popular: true,
      },
    ],
  },
];

export function getProductBySlug(gameSlug: string, productSlug: string) {
  const game = CATALOG.find((g) => g.slug === gameSlug);
  if (!game) return null;
  return game.products.find((p) => p.slug === productSlug) || null;
}

export function getGameBySlug(slug: string) {
  return CATALOG.find((g) => g.slug === slug) || null;
}

export function getPopularProducts() {
  return CATALOG.flatMap((g) => g.products).filter((p) => p.popular);
}
