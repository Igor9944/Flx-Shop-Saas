/**
 * FLEX SHOP — Admin layout
 * Server component. Protected: requires an authenticated admin session.
 * Falls back gracefully when Supabase credentials are not configured
 * (local development without .env.local) — no fake credentials are used.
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
  Menu,
  ChevronRight,
} from "lucide-react";
import { getTranslations } from "@/i18n/server";
import { requireAdmin } from "@/lib/supabase/auth";

const ADMIN_MODULES = [
  { key: "dashboard", labelKey: "admin.dashboard", icon: LayoutDashboard, href: "/admin", implemented: true },
  { key: "orders", labelKey: "admin.orders", icon: ShoppingCart, href: "/admin/orders", implemented: true },
  { key: "payments", labelKey: "admin.payments", icon: CreditCard, href: "/admin/payments", implemented: true },
  { key: "providers", labelKey: "admin.providers", icon: Shield, href: "/admin/providers", implemented: true },
  { key: "fulfillment", labelKey: "admin.fulfillment", icon: Package, href: "/admin/fulfillment", implemented: true },
  { key: "catalog", labelKey: "admin.products", icon: LayoutDashboard, href: "/admin/catalog", implemented: false },
  { key: "games", labelKey: "admin.games", icon: LayoutDashboard, href: "/admin/games", implemented: false },
  { key: "users", labelKey: "admin.users", icon: Users, href: "/admin/users", implemented: false },
  { key: "support", labelKey: "admin.support", icon: Ticket, href: "/admin/support", implemented: false },
  { key: "analytics", labelKey: "admin.analytics", icon: BarChart3, href: "/admin/analytics", implemented: false },
  { key: "notifications", labelKey: "admin.notifications", icon: FileText, href: "/admin/notifications", implemented: false },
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

  let authorized = false;
  let configError: string | null = null;

  try {
    const result = await requireAdmin();
    authorized = result.authorized;
  } catch {
    configError =
      "Supabase non configuré. Définissez NEXT_PUBLIC_SUPABASE_URL, " +
      "NEXT_PUBLIC_SUPABASE_ANON_KEY et SUPABASE_SERVICE_ROLE_KEY dans .env.local " +
      "(aucune donnée de production n'est utilisée en mode développement).";
  }

  if (configError) {
    return (
      <main className="flex-1 p-8">
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/50 rounded-xl p-6 max-w-2xl">
          <h2 className="text-lg font-bold text-amber-900 dark:text-amber-100 mb-2">
            Administration — accès restreint
          </h2>
          <p className="text-amber-800 dark:text-amber-200 mb-4">{configError}</p>
          <Link
            href="/"
            className="text-sm font-medium text-orange-600 dark:text-orange-400 hover:underline"
          >
            Retour à l'accueil
          </Link>
        </div>
      </main>
    );
  }

  if (!authorized) {
    redirect("/auth/login");
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <aside className="hidden w-64 flex-col border-r border-border bg-white dark:bg-slate-900 md:flex">
        <div className="p-6 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <LayoutDashboard className="w-5 h-5 text-orange-600" />
            <span className="font-bold text-slate-900 dark:text-white">FLEX SHOP</span>
          </Link>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Administration
          </p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {ADMIN_MODULES.map((module) => {
            const ImplementedIcon = module.icon;
            if (module.implemented) {
              return (
                <Link
                  key={module.key}
                  href={module.href}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <ImplementedIcon className="w-4 h-4 shrink-0" />
                  <span>{t(module.labelKey as any)}</span>
                </Link>
              );
            }
            return (
              <div
                key={module.key}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 dark:text-slate-600 cursor-not-allowed"
              >
                <ImplementedIcon className="w-4 h-4 shrink-0 text-slate-400" />
                <span>{t(module.labelKey as any)}</span>
                <span className="ml-auto text-[10px] text-amber-500">Bientôt</span>
              </div>
            );
          })}
        </nav>
        <div className="p-6 border-t border-border">
          <Link
            href="/auth/logout"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>{t("common.logout")}</span>
          </Link>
        </div>
      </aside>

      <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-900 p-6 md:p-8">
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            {t("admin.dashboard")}
          </h1>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Shield className="w-3 h-3" />
            <span>Mode restreint — admin</span>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
