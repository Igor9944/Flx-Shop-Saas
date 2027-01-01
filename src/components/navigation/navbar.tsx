"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { LocaleSwitcher } from "@/components/navigation/locale-switcher";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { FlexShopLogo } from "@/components/brand/flex-shop-logo";
import {
  Menu,
  ShoppingCart,
  User,
  Package,
  CreditCard,
  Bell,
  Headphones,
  LogIn,
  UserPlus,
  Bot,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/stores/cart";
import type { Locale } from "@/i18n";

const NAV_LINKS = [
  { href: "", labelKey: "common.home" },
  { href: "/games", labelKey: "common.games" },
  { href: "/faq", labelKey: "common.faq" },
  { href: "/support", labelKey: "common.support" },
];

const USER_LINKS = [
  { href: "/orders", labelKey: "common.orders", icon: Package },
  { href: "/transactions", labelKey: "common.transactions", icon: CreditCard },
  { href: "/notifications", labelKey: "common.notifications", icon: Bell },
  { href: "/profile", labelKey: "common.profile", icon: User },
  { href: "/ai/chat", labelKey: "ai.chat.title", icon: Bot },
  { href: "/support", labelKey: "common.support", icon: Headphones },
];

export function Navbar({ locale }: { locale: Locale }) {
  const t = useTranslations();
  const [open, setOpen] = React.useState(false);
  const count = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );
  const isEn = locale === "en";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:gap-5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href={`/${locale}`}
          aria-label="FLEX SHOP"
          className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <FlexShopLogo size="md" priority />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label={isEn ? "Main navigation" : "Navigation principale"}
          className="ml-2 hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.href || "home"}
              href={`/${locale}${link.href}`}
              matchPath={link.href || "/"}
              label={t(link.labelKey as never)}
            />
          ))}
        </nav>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-1 sm:gap-1.5">
          <LocaleSwitcher locale={locale} className="hidden sm:inline-flex" />
          <ThemeToggle locale={locale} />

          {/* Cart */}
          <Link
            href={`/${locale}/checkout`}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label={
              isEn ? `Cart, ${count} items` : `Panier, ${count} articles`
            }
          >
            <ShoppingCart className="h-[18px] w-[18px]" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-blue-600 px-1 text-[11px] font-bold text-white shadow-sm ring-2 ring-background">
                {count}
              </span>
            )}
          </Link>

          {/* Desktop Account Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="hidden h-9 items-center gap-2 rounded-xl border border-border bg-card px-3 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:inline-flex"
                aria-label={t("navigation.account")}
              >
                <User className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                <span>{t("navigation.account")}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t("navigation.account")}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {USER_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <DropdownMenuItem key={link.href} asChild>
                    <Link
                      href={`/${locale}${link.href}`}
                      className="flex w-full cursor-pointer items-center gap-2.5"
                    >
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span>{t(link.labelKey as never)}</span>
                    </Link>
                  </DropdownMenuItem>
                );
              })}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link
                  href={`/${locale}/auth/login`}
                  className="flex w-full cursor-pointer items-center gap-2.5 font-medium text-blue-600 dark:text-sky-400"
                >
                  <LogIn className="h-4 w-4" />
                  <span>{t("auth.signIn")}</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  href={`/${locale}/auth/signup`}
                  className="flex w-full cursor-pointer items-center gap-2.5"
                >
                  <UserPlus className="h-4 w-4 text-muted-foreground" />
                  <span>{t("auth.createAccount")}</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Primary desktop Login shortcut */}
          <Link
            href={`/${locale}/auth/login`}
            className="hidden h-9 items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:inline-flex"
          >
            <LogIn className="h-4 w-4" />
            <span>{t("common.login")}</span>
          </Link>

          {/* Mobile Menu Drawer */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:hidden"
                aria-label={isEn ? "Open menu" : "Ouvrir le menu"}
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent className="flex w-[290px] flex-col p-0 sm:w-[320px]">
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <Link href={`/${locale}`} onClick={() => setOpen(false)}>
                  <FlexShopLogo size="sm" />
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t("common.close")}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <SheetTitle className="sr-only">
                {isEn ? "Navigation menu" : "Menu de navigation"}
              </SheetTitle>
              <SheetDescription className="sr-only">
                {isEn
                  ? "Browse pages, account options, language and theme."
                  : "Accéder aux pages, au compte, à la langue et au thème."}
              </SheetDescription>

              <div className="flex-1 overflow-y-auto px-4 py-4">
                <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {isEn ? "Navigation" : "Navigation"}
                </p>
                <div className="space-y-1">
                  {NAV_LINKS.map((link) => (
                    <NavLink
                      key={link.href || "home-mobile"}
                      href={`/${locale}${link.href}`}
                      matchPath={link.href || "/"}
                      label={t(link.labelKey as never)}
                      onClick={() => setOpen(false)}
                      fullWidth
                    />
                  ))}
                </div>

                <div className="my-4 border-t border-border" />
                <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {t("navigation.account")}
                </p>
                <div className="space-y-1">
                  {USER_LINKS.map((link) => {
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.href}
                        href={`/${locale}${link.href}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{t(link.labelKey as never)}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 border-t border-border p-4">
                <div className="flex items-center justify-between gap-2">
                  <LocaleSwitcher locale={locale} />
                  <ThemeToggle locale={locale} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={`/${locale}/auth/login`}
                    onClick={() => setOpen(false)}
                    className="fs-btn-primary px-3 py-2 text-xs"
                  >
                    {t("common.login")}
                  </Link>
                  <Link
                    href={`/${locale}/auth/signup`}
                    onClick={() => setOpen(false)}
                    className="fs-btn-secondary px-3 py-2 text-xs"
                  >
                    {t("auth.signUp")}
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  matchPath,
  label,
  fullWidth = false,
  onClick,
}: {
  href: string;
  matchPath: string;
  label: string;
  fullWidth?: boolean;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const pathWithoutLocale =
    pathname.replace(/^\/(?:fr|en)(?=\/|$)/, "") || "/";
  const isActive =
    matchPath === "/"
      ? pathWithoutLocale === "/"
      : pathWithoutLocale === matchPath ||
        pathWithoutLocale.startsWith(`${matchPath}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
        fullWidth && "w-full py-2.5",
        isActive
          ? "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-sky-300"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
    >
      {label}
    </Link>
  );
}
