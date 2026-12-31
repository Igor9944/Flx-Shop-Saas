/**
 * FLEX SHOP — next-intl routing
 */
import { createNavigation } from "next-intl/navigation";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  pathnames: {
    "/": "/",
    "/games": "/games",
    "/games/[slug]": "/games/[slug]",
    "/games/[gameSlug]/[productSlug]": "/games/[gameSlug]/[productSlug]",
    "/auth/login": "/auth/login",
    "/auth/signup": "/auth/signup",
    "/auth/reset-password": "/auth/reset-password",
    "/checkout": "/checkout",
    "/orders": "/orders",
    "/transactions": "/transactions",
    "/profile": "/profile",
    "/notifications": "/notifications",
    "/support": "/support",
    "/support/tickets": "/support/tickets",
    "/faq": "/faq",
    "/admin": "/admin",
    "/admin/dashboard": "/admin/dashboard",
    "/admin/orders": "/admin/orders",
    "/admin/products": "/admin/products",
    "/admin/games": "/admin/games",
    "/admin/users": "/admin/users",
    "/admin/vendors": "/admin/vendors",
    "/admin/payments": "/admin/payments",
    "/admin/fulfillment": "/admin/fulfillment",
    "/admin/analytics": "/admin/analytics",
    "/admin/settings": "/admin/settings",
    "/ai/chat": "/ai/chat",
  },
});

export type Pathnames = keyof typeof routing.pathnames;

export const {
  Link,
  redirect,
  usePathname,
  useRouter,
  getPathname,
} = createNavigation(routing);
