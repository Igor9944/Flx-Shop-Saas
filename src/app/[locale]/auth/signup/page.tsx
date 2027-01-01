/**
 * FLEX SHOP — Signup page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { FlexShopLogo } from "@/components/brand/flex-shop-logo";
import { SignupForm } from "@/components/auth/signup-form";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function SignupPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isEn = locale === "en";

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center">
          <Link href={`/${locale}`} className="inline-flex justify-center">
            <FlexShopLogo size="lg" priority />
          </Link>
          <h1 className="mt-5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {t("auth.createAccount")}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t("auth.createAccountSub")}
          </p>
        </div>

        <div className="fs-card space-y-5 p-6 sm:p-7">
          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {isEn
                ? "Account creation and email verification require Supabase."
                : "L’inscription et la vérification e-mail nécessitent Supabase."}
            </span>
          </div>

          <SignupForm
            locale={locale}
            labels={{
              firstNameLabel: t("auth.firstNameLabel"),
              firstNamePlaceholder: t("auth.firstNamePlaceholder"),
              lastNameLabel: t("auth.lastNameLabel"),
              lastNamePlaceholder: t("auth.lastNamePlaceholder"),
              emailLabel: t("auth.emailLabel"),
              emailPlaceholder: t("auth.emailPlaceholder"),
              phoneLabel: t("auth.phoneLabel"),
              phonePlaceholder: t("auth.phonePlaceholder"),
              passwordLabel: t("auth.passwordLabel"),
              confirmPasswordLabel: t("auth.confirmPasswordLabel"),
              passwordPlaceholder: t("auth.passwordPlaceholder"),
              signUp: t("auth.signUp"),
              haveAccount: t("auth.haveAccount"),
              signIn: t("auth.signIn"),
            }}
          />
        </div>
      </div>
    </main>
  );
}
