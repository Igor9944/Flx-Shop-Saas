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
  Sparkles,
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
    <header className="sticky top-0 z-40 w-full border-b border-blue-500/10 bg-background/95 backdrop-blur-xl shadow-lg shadow-blue-950/5">
      <div className="fs-circuit-bg absolute inset-0 opacity-20 pointer-events-none" />
      <div className="relative mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:gap-5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href={`/${locale}`}
          aria-label="FLEX SHOP"
          className="inline-flex shrink-0 items-center rounded-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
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
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/5 text-slate-400 transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label={
              isEn ? `Cart, ${count} items` : `Panier, ${count} articles`
            }
          >
            <ShoppingCart className="h-[18px] w-[18px]" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 px-1 text-[10px] font-bold text-white shadow-lg shadow-blue-600/50 ring-2 ring-background">
                {count}
              </span>
            )}
          </Link>

          {/* Desktop Account Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="hidden h-10 items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 text-sm font-medium text-slate-300 shadow-sm transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:inline-flex"
                aria-label={t("navigation.account")}
              >
                <User className="h-4 w-4 text-sky-400" />
                <span>{t("navigation.account")}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 border-blue-500/20 bg-slate-900/95 backdrop-blur-xl">
              <DropdownMenuLabel className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t("navigation.account")}
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-blue-500/10" />
              {USER_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <DropdownMenuItem key={link.href} asChild>
                    <Link
                      href={`/${locale}${link.href}`}
                      className="flex w-full cursor-pointer items-center gap-2.5 text-slate-300 hover:text-white"
                    >
                      <Icon className="h-4 w-4 text-sky-400" />
                      <span>{t(link.labelKey as never)}</span>
                    </Link>
                  </DropdownMenuItem>
                );
              })}
              <DropdownMenuSeparator className="bg-blue-500/10" />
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
                  className="flex w-full cursor-pointer items-center gap-2.5 text-slate-300 hover:text-white"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>{t("auth.createAccount")}</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Primary desktop Login */}
          <Link
            href={`/${locale}/auth/login`}
            className="hidden h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:shadow-xl hover:shadow-blue-600/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:inline-flex"
          >
            <LogIn className="h-4 w-4" />
            <span>{t("common.login")}</span>
          </Link>

          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/5 text-slate-400 transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:hidden"
                aria-label={isEn ? "Open menu" : "Ouvrir le menu"}
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent className="flex w-[300px] flex-col border-l border-blue-500/20 bg-slate-950/95 p-0 backdrop-blur-xl sm:w-[340px]">
              <div className="flex items-center justify-between border-b border-blue-500/10 px-6 py-4">
                <Link href={`/${locale}`} onClick={() => setOpen(false)}>
                  <FlexShopLogo size="sm" />
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t("common.close")}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-blue-500/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-6">
                <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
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

                <div className="my-6 border-t border-blue-500/10" />
                <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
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
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 transition-all hover:bg-blue-500/10 hover:text-white"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-sky-400" />
                        <span>{t(link.labelKey as never)}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 border-t border-blue-500/10 p-4">
                <div className="flex items-center justify-between gap-2">
                  <LocaleSwitcher locale={locale} />
                  <ThemeToggle locale={locale} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={`/${locale}/auth/login`}
                    onClick={() => setOpen(false)}
                    className="fs-btn-primary px-3 py-2.5 text-xs"
                  >
                    {t("common.login")}
                  </Link>
                  <Link
                    href={`/${locale}/auth/signup`}
                    onClick={() => setOpen(false)}
                    className="fs-btn-secondary px-3 py-2.5 text-xs"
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
        "relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
        fullWidth && "w-full py-2.5",
        isActive
          ? "bg-blue-500/10 text-white shadow-sm"
          : "text-slate-400 hover:bg-blue-500/5 hover:text-white"
      )}
    >
      {label}
    </Link>
  );
}
