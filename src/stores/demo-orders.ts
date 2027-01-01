import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/stores/cart";

export type DemoOrderStatus = "completed" | "processing" | "pending";

export interface DemoOrder {
  id: string;
  createdAt: string;
  productFr: string;
  productEn: string;
  status: DemoOrderStatus;
  paymentStatus: "SUCCEEDED" | "PENDING";
  fulfillmentStatus: "DELIVERED" | "PROCESSING" | "QUEUED";
  emailStatus: "SENT" | "NOT_REQUIRED";
  total: number;
  currency: string;
  items: {
    name: string;
    quantity: number;
    unitPrice: number;
    playerId?: string;
    gameUsername?: string;
    server?: string;
  }[];
  paymentMethod: string;
  isDemo: true;
}

const INITIAL_ORDERS: DemoOrder[] = [
  {
    id: "FLEX-1001",
    createdAt: "2026-12-12T10:15:00Z",
    productFr: "Free Fire — 1060 Diamants",
    productEn: "Free Fire — 1060 Diamonds",
    status: "completed",
    paymentStatus: "SUCCEEDED",
    fulfillmentStatus: "DELIVERED",
    emailStatus: "SENT",
    total: 7500,
    currency: "XOF",
    paymentMethod: "Flooz (démo)",
    items: [
      {
        name: "Free Fire — 1060 Diamants",
        quantity: 1,
        unitPrice: 7500,
        playerId: "1234567890",
        gameUsername: "DemoPlayerTG",
        server: "Global",
      },
    ],
    isDemo: true,
  },
  {
    id: "FLEX-1002",
    createdAt: "2026-12-10T14:40:00Z",
    productFr: "Fortnite — 1000 V-Bucks",
    productEn: "Fortnite — 1000 V-Bucks",
    status: "processing",
    paymentStatus: "SUCCEEDED",
    fulfillmentStatus: "PROCESSING",
    emailStatus: "SENT",
    total: 4500,
    currency: "XOF",
    paymentMethod: "Mixx by Yas (démo)",
    items: [
      {
        name: "Fortnite — 1000 V-Bucks",
        quantity: 1,
        unitPrice: 4500,
        playerId: "client@exemple.tg",
      },
    ],
    isDemo: true,
  },
  {
    id: "FLEX-1003",
    createdAt: "2026-12-08T09:05:00Z",
    productFr: "Free Fire — 319 Diamants",
    productEn: "Free Fire — 319 Diamonds",
    status: "pending",
    paymentStatus: "PENDING",
    fulfillmentStatus: "QUEUED",
    emailStatus: "NOT_REQUIRED",
    total: 2500,
    currency: "XOF",
    paymentMethod: "Flooz (démo)",
    items: [
      {
        name: "Free Fire — 319 Diamants",
        quantity: 1,
        unitPrice: 2500,
        playerId: "9876543210",
      },
    ],
    isDemo: true,
  },
];

interface DemoOrdersState {
  orders: DemoOrder[];
  createFromCart: (items: CartItem[], paymentMethod: string) => DemoOrder;
  getOrder: (id: string) => DemoOrder | undefined;
}

export const useDemoOrdersStore = create<DemoOrdersState>()(
  persist(
    (set, get) => ({
      orders: INITIAL_ORDERS,
      createFromCart: (items, paymentMethod) => {
        const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const firstName = items[0]?.name ?? "Commande démo";
        const suffix = Math.floor(1000 + Math.random() * 9000);
        const newOrder: DemoOrder = {
          id: `FLEX-DEMO-${suffix}`,
          createdAt: new Date().toISOString(),
          productFr:
            items.length > 1 ? `${firstName} (+${items.length - 1})` : firstName,
          productEn:
            items.length > 1 ? `${firstName} (+${items.length - 1})` : firstName,
          status: "pending",
          paymentStatus: "PENDING",
          fulfillmentStatus: "QUEUED",
          emailStatus: "NOT_REQUIRED",
          total,
          currency: "XOF",
          paymentMethod: `${paymentMethod} (démo)`,
          items: items.map((item) => ({
            name: item.name,
            quantity: item.quantity,
            unitPrice: item.price,
            playerId: item.playerId,
            gameUsername: item.gameUsername,
            server: item.server,
          })),
          isDemo: true,
        };
        set((state) => ({ orders: [newOrder, ...state.orders] }));
        return newOrder;
      },
      getOrder: (id) => get().orders.find((o) => o.id === id),
    }),
    { name: "flex-shop-demo-orders" }
  )
);
