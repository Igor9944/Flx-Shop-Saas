/**
 * FLEX SHOP — Admin layout
 * Server component. Protected: requires an authenticated admin session.
 * Falls back gracefully when Supabase credentials are not configured.
 */
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  CreditCard,
  Package,
  Ticket,
  Users,
  Settings,
  BarChart3,
  Shield,
  FileText,
  LogOut,
  Gamepad2,
} from "lucide-react";
import { getTranslations } from "@/i18n/server";
import { requireAdmin } from "@/lib/supabase/auth";
import { FlexShopLogo } from "@/components/brand/flex-shop-logo";

const ADMIN_MODULES = [
  { key: "dashboard", labelKey: "admin.dashboard", icon: LayoutDashboard, href: "/admin", implemented: true },
  { key: "orders", labelKey: "admin.orders", icon: ShoppingCart, href: "/admin/orders", implemented: true },
  { key: "payments", labelKey: "admin.payments", icon: CreditCard, href: "/admin/payments", implemented: true },
  { key: "providers", labelKey: "admin.providers", icon: Shield, href: "/admin/providers", implemented: true },
  { key: "fulfillment", labelKey: "admin.fulfillment", icon: Package, href: "/admin/fulfillment", implemented: true },
  { key: "catalog", labelKey: "admin.products", icon: FileText, href: "/admin/catalog", implemented: false },
  { key: "games", labelKey: "admin.games", icon: Gamepad2, href: "/admin/games", implemented: false },
  { key: "users", labelKey: "admin.users", icon: Users, href: "/admin/users", implemented: false },
  { key: "support", labelKey: "admin.support", icon: Ticket, href: "/admin/support", implemented: false },
  { key: "analytics", labelKey: "admin.analytics", icon: BarChart3, href: "/admin/analytics", implemented: false },
  { key: "settings", labelKey: "admin.settings", icon: Settings, href: "/admin/settings", implemented: false },
];

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isEn = locale === "en";

  let authorized = false;
  let configError: string | null = null;

  try {
    const result = await requireAdmin();
    authorized = result.authorized;
  } catch {
    configError = isEn
      ? "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY in .env.local."
      : "Supabase non configuré. Définissez NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY et SUPABASE_SERVICE_ROLE_KEY dans .env.local.";
  }

  if (configError) {
    return (
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12">
        <div className="fs-card border-amber-300 bg-amber-50/70 p-6 dark:border-amber-500/30 dark:bg-amber-500/10">
          <div className="mb-3 flex items-center gap-2 text-amber-900 dark:text-amber-200">
            <Shield className="h-5 w-5" />
            <h1 className="text-lg font-bold">
              {isEn ? "Administration — restricted access" : "Administration — accès restreint"}
            </h1>
          </div>
          <p className="mb-5 text-sm text-amber-900/90 dark:text-amber-200/90">
            {configError}
          </p>
          <Link href={`/${locale}`} className="fs-btn-primary">
            {isEn ? "Back to home" : "Retour à l’accueil"}
          </Link>
        </div>
      </main>
    );
  }

  if (!authorized) {
    redirect(`/${locale}/auth/login`);
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-1 flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card md:flex">
        <div className="border-b border-border p-5">
          <Link href={`/${locale}`} className="inline-flex">
            <FlexShopLogo size="sm" />
          </Link>
          <p className="mt-1.5 text-xs font-medium text-muted-foreground">
            {isEn ? "Back-office console" : "Console d’administration"}
          </p>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {ADMIN_MODULES.map((module) => {
            const Icon = module.icon;
            if (module.implemented) {
              return (
                <Link
                  key={module.key}
                  href={`/${locale}${module.href}`}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-500/15 dark:hover:text-sky-300"
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{t(module.labelKey as never)}</span>
                </Link>
              );
            }
            return (
              <div
                key={module.key}
                className="flex cursor-not-allowed items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-muted-foreground/60"
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{t(module.labelKey as never)}</span>
                <span className="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                  {isEn ? "Soon" : "Bientôt"}
                </span>
              </div>
            );
          })}
        </nav>
        <div className="border-t border-border p-3">
          <Link
            href={`/${locale}/auth/login`}
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
            <span>{t("common.logout")}</span>
          </Link>
        </div>
      </aside>

      {/* Mobile horizontal admin nav */}
      <nav className="flex gap-2 overflow-x-auto border-b border-border bg-card px-4 py-2.5 no-scrollbar md:hidden">
        {ADMIN_MODULES.filter((m) => m.implemented).map((module) => {
          const Icon = module.icon;
          return (
            <Link
              key={module.key}
              href={`/${locale}${module.href}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
            >
              <Icon className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
              {t(module.labelKey as never)}
            </Link>
          );
        })}
      </nav>

      <div className="flex-1 overflow-y-auto bg-muted/30 p-5 md:p-8">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            {t("admin.dashboard")}
          </h1>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-sky-300">
            <Shield className="h-3.5 w-3.5" />
            {isEn ? "Restricted mode — admin" : "Mode restreint — admin"}
          </span>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
