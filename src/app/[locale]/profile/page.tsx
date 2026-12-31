/**
 * FLEX SHOP — Profile page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, User, CreditCard, Bell, Package, Headphones } from "lucide-react";

const PROFILE_SECTIONS = [
  { href: "/profile", labelKey: "common.profile", icon: User },
  { href: "/orders", labelKey: "common.orders", icon: Package },
  { href: "/transactions", labelKey: "common.transactions", icon: CreditCard },
  { href: "/notifications", labelKey: "common.notifications", icon: Bell },
  { href: "/support", labelKey: "common.support", icon: Headphones },
];

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);

  return (
    <main className="flex-1 max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            {t("profile.title")}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Gérez vos informations personnelles et votre compte.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">JD</span>
              </div>
              <div>
                <div className="text-base font-bold text-slate-900 dark:text-slate-100">Jean Dupont</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">jean@example.com</div>
              </div>
            </div>
            <nav className="space-y-1">
              {PROFILE_SECTIONS.map((section) => (
                <Link
                  key={section.href}
                  href={section.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
                >
                  <section.icon className="w-4 h-4" />
                  {t(section.labelKey as never)}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-9 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-6">
              {t("profile.personalInfo")}
            </h2>
            <form className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("profile.firstName")}
                </label>
                <input
                  type="text"
                  defaultValue="Jean"
                  className="w-full px-3 py-2.5 text-base text-slate-900 bg-transparent border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                />
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("profile.lastName")}
                </label>
                <input
                  type="text"
                  defaultValue="Dupont"
                  className="w-full px-3 py-2.5 text-base text-slate-900 bg-transparent border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                />
              </div>
              <div className="space-y-3 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("profile.email")}
                </label>
                <input
                  type="email"
                  defaultValue="jean@example.com"
                  className="w-full px-3 py-2.5 text-base text-slate-900 bg-transparent border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                />
              </div>
              <div className="space-y-3 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("profile.phone")}
                </label>
                <input
                  type="tel"
                  defaultValue="+228 XX XX XX XX"
                  className="w-full px-3 py-2.5 text-base text-slate-900 bg-transparent border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                />
              </div>
              <div className="space-y-3 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("profile.country")}
                </label>
                <select
                  className="w-full px-3 py-2.5 text-base text-slate-900 bg-transparent border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                >
                  <option>Togo</option>
                  <option>Bénin</option>
                  <option>Côte d'Ivoire</option>
                  <option>Sénégal</option>
                  <option>Autre</option>
                </select>
              </div>
              <div className="space-y-3 md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("profile.currency")}
                </label>
                <select
                  className="w-full px-3 py-2.5 text-base text-slate-900 bg-transparent border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                >
                  <option>XOF — Franc CFA</option>
                  <option>USD — Dollar américain</option>
                  <option>EUR — Euro</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="button"
                  className="flex w-full justify-center py-3 px-6 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-orange-500 transition-colors"
                >
                  {t("common.save")}
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-6">
              {t("profile.security")}
            </h2>
            <form className="space-y-6">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("profile.currentPassword")}
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2.5 text-base text-slate-900 bg-transparent border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                />
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("profile.newPassword")}
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2.5 text-base text-slate-900 bg-transparent border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                />
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {t("profile.confirmNewPassword")}
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2.5 text-base text-slate-900 bg-transparent border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                />
              </div>
              <button
                type="button"
                className="flex w-full justify-center py-3 px-6 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-orange-500 transition-colors"
              >
                {t("profile.changePassword")}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
