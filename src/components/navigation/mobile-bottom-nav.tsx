"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Gamepad2, ShoppingCart, Headphones, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/stores/cart";
import type { Locale } from "@/i18n";

export function MobileBottomNav({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const count = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );
  const pathWithoutLocale =
    pathname.replace(/^\/(?:fr|en)(?=\/|$)/, "") || "/";
  const isEn = locale === "en";

  const items = [
    { href: "", match: "/", label: isEn ? "Home" : "Accueil", icon: Home },
    { href: "/games", match: "/games", label: isEn ? "Games" : "Jeux", icon: Gamepad2 },
    {
      href: "/checkout",
      match: "/checkout",
      label: isEn ? "Cart" : "Panier",
      icon: ShoppingCart,
      badge: count,
    },
    { href: "/support", match: "/support", label: isEn ? "Support" : "Aide", icon: Headphones },
    { href: "/profile", match: "/profile", label: isEn ? "Account" : "Compte", icon: User },
  ];

  // Hide inside admin console
  if (pathWithoutLocale.startsWith("/admin")) {
    return null;
  }

  return (
    <nav
      aria-label={isEn ? "Quick mobile navigation" : "Navigation rapide mobile"}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/90 bg-background/95 backdrop-blur-md md:hidden pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.match === "/"
              ? pathWithoutLocale === "/"
              : pathWithoutLocale === item.match ||
                pathWithoutLocale.startsWith(`${item.match}/`);
          return (
            <Link
              key={item.match}
              href={`/${locale}${item.href}`}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative flex min-h-[58px] flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium transition-colors",
                isActive
                  ? "text-blue-600 dark:text-sky-400"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <span className="absolute inset-x-4 top-0 h-0.5 rounded-full bg-blue-600 dark:bg-sky-400" />
              )}
              <span className="relative">
                <Icon className="h-5 w-5" />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white ring-2 ring-background">
                    {item.badge}
                  </span>
                )}
              </span>
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
