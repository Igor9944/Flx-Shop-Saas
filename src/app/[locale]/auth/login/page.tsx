/**
 * FLEX SHOP — Login page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ShieldCheck, AlertCircle } from "lucide-react";
import { FlexShopLogo } from "@/components/brand/flex-shop-logo";
import { LoginForm } from "@/components/auth/login-form";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isEn = locale === "en";

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Link href={`/${locale}`} className="inline-flex justify-center">
            <FlexShopLogo size="lg" priority />
          </Link>
          <h1 className="mt-5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {t("auth.welcomeBack")}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t("auth.welcomeBackSub")}
          </p>
        </div>

        <div className="fs-card space-y-5 p-6 sm:p-7">
          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {isEn
                ? "Real authentication requires Supabase environment keys."
                : "La connexion réelle nécessite les clés Supabase configurées."}
            </span>
          </div>

          <LoginForm
            locale={locale}
            labels={{
              emailLabel: t("auth.emailLabel"),
              emailPlaceholder: t("auth.emailPlaceholder"),
              passwordLabel: t("auth.passwordLabel"),
              passwordPlaceholder: t("auth.passwordPlaceholder"),
              rememberMe: t("auth.rememberMe"),
              forgotPassword: t("auth.forgotPassword"),
              signIn: t("auth.signIn"),
              noAccount: t("auth.noAccount"),
              signUp: t("auth.signUp"),
            }}
          />
        </div>

        <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          {isEn
            ? "Passwords are never stored in plain text."
            : "Les mots de passe ne sont jamais stockés en clair."}
        </p>
      </div>
    </main>
  );
}
