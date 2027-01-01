/**
 * FLEX SHOP — Reset password page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { FlexShopLogo } from "@/components/brand/flex-shop-logo";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function ResetPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-6">
        <Link
          href={`/${locale}/auth/login`}
          className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          {t("common.back")}
        </Link>

        <div className="text-center">
          <Link href={`/${locale}`} className="inline-flex justify-center">
            <FlexShopLogo size="lg" priority />
          </Link>
          <h1 className="mt-5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {t("auth.resetPassword")}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t("auth.resetPasswordLink")}
          </p>
        </div>

        <div className="fs-card p-6 sm:p-7">
          <ResetPasswordForm
            locale={locale}
            labels={{
              emailLabel: t("auth.emailLabel"),
              emailPlaceholder: t("auth.emailPlaceholder"),
              resetPasswordLink: t("auth.resetPasswordLink"),
              haveAccount: t("auth.haveAccount"),
              signIn: t("auth.signIn"),
            }}
          />
        </div>
      </div>
    </main>
  );
}
