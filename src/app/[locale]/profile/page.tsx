/**
 * FLEX SHOP — Profile page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { User, CreditCard, Bell, Package, Headphones } from "lucide-react";
import { ProfileForms } from "@/components/profile/profile-forms";

const PROFILE_SECTIONS = [
  { href: "/profile", labelKey: "common.profile", icon: User, active: true },
  { href: "/orders", labelKey: "common.orders", icon: Package, active: false },
  { href: "/transactions", labelKey: "common.transactions", icon: CreditCard, active: false },
  { href: "/notifications", labelKey: "common.notifications", icon: Bell, active: false },
  { href: "/support", labelKey: "common.support", icon: Headphones, active: false },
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
  const isEn = locale === "en";

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t("profile.title")}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isEn
            ? "Manage your personal details, language preferences and security."
            : "Gérez vos informations personnelles, préférences et sécurité."}
        </p>
      </div>

      {/* Mobile horizontal tabs */}
      <nav className="mb-6 flex gap-2 overflow-x-auto no-scrollbar lg:hidden">
        {PROFILE_SECTIONS.map((section) => {
          const Icon = section.icon;
          return (
            <Link
              key={section.href}
              href={`/${locale}${section.href}`}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                section.active
                  ? "bg-blue-600 text-white"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t(section.labelKey as never)}
            </Link>
          );
        })}
      </nav>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="fs-card sticky top-20 p-5">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white shadow-sm">
                JD
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-foreground">
                  Jean Dupont
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  jean@example.com
                </p>
              </div>
            </div>
            <nav className="space-y-1">
              {PROFILE_SECTIONS.map((section) => {
                const Icon = section.icon;
                return (
                  <Link
                    key={section.href}
                    href={`/${locale}${section.href}`}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      section.active
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-sky-300"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {t(section.labelKey as never)}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Content */}
        <div className="lg:col-span-9">
          <ProfileForms
            locale={locale}
            labels={{
              personalInfo: t("profile.personalInfo"),
              firstName: t("profile.firstName"),
              lastName: t("profile.lastName"),
              email: t("profile.email"),
              phone: t("profile.phone"),
              country: t("profile.country"),
              currency: t("profile.currency"),
              save: t("common.save"),
              security: t("profile.security"),
              currentPassword: t("profile.currentPassword"),
              newPassword: t("profile.newPassword"),
              confirmNewPassword: t("profile.confirmNewPassword"),
              changePassword: t("profile.changePassword"),
            }}
          />
        </div>
      </div>
    </main>
  );
}
