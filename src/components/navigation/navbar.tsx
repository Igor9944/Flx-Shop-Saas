"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { LocaleSwitcher } from "@/components/navigation/locale-switcher";
import {
  Menu,
  X,
  ShoppingCart,
  User,
  Search,
  Moon,
  Sun,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useThemeStore } from "@/stores/theme";

const NAV_LINKS = [
  { href: "/", labelKey: "common.home" },
  { href: "/games", labelKey: "common.games" },
  { href: "/marketplace", labelKey: "common.marketplace" },
  { href: "/catalogue", labelKey: "common.catalogue" },
];

const USER_LINKS = [
  { href: "/orders", labelKey: "common.orders" },
  { href: "/transactions", labelKey: "common.transactions" },
  { href: "/profile", labelKey: "common.profile" },
  { href: "/support", labelKey: "common.support" },
];

export function Navbar({ locale }: { locale: string }) {
  const pathname = usePathname();
  const t = useTranslations("common");

  const { theme, toggleTheme } = useThemeStore();

  const count = 0;

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-transparent bg-transparent px-2 py-1 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring transition-colors"
          aria-label={t("common.home")}
        >
          <Menu className="w-5 h-5" />
        </button>
      </SheetTrigger>
      <SheetContent className="w-[260px] sm:w-[320px] p-0">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              FLEX SHOP
            </span>
          </Link>
          <button
            onClick={toggleTheme}
            className="rounded-md p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        </div>

        <div className="px-6 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} labelKey={link.labelKey} />
          ))}
        </div>

        <div className="px-6 py-4 border-t border-border">
          <LocaleSwitcher locale={locale as never} />
        </div>

        <div className="px-6 py-4 space-y-2 border-t border-border mt-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex w-full items-center gap-3 rounded-lg border border-input bg-transparent px-3 py-2 text-left text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring transition-colors" aria-label="Account">
                <User className="w-4 h-4 shrink-0" />
                <span className="flex-1">Compte</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[220px]">
              {USER_LINKS.map((link) => (
                <DropdownMenuItem key={link.href} onSelect={() => {}}>
                  <Link
                    href={link.href}
                    className="block w-full text-sm text-muted-foreground hover:text-accent-foreground dark:text-slate-400 dark:hover:text-slate-100"
                  >
                    {t(link.labelKey as never)}
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => {}}>
                <Link href="/auth/login" className="block w-full text-sm text-muted-foreground hover:text-accent-foreground dark:text-slate-400 dark:hover:text-slate-100">
                  Connexion
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex items-center gap-3 mt-2">
            <a
              href="/cart"
              className="relative flex h-9 w-9 items-center justify-center rounded-md border border-input bg-background text-muted-foreground hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {count > 0 && (
                <span className="absolute top-1 right-1 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-background bg-destructive px-[8px] text-[10px] font-semibold text-background">
                  {count}
                </span>
              )}
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function NavLink({
  href,
  labelKey,
}: {
  href: string;
  labelKey: string;
}) {
  const pathname = usePathname();
  const t = useTranslations("common");
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        isActive
          ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100"
          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
      )}
    >
      {t(labelKey as never)}
    </Link>
  );
}
