/**
 * FLEX SHOP — Checkout page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import {
  ChevronLeft,
  CreditCard,
  Phone,
  Wallet,
  ShieldCheck,
  Check,
} from "lucide-react";
import { CartSummary } from "@/components/checkout/cart-summary";
import { DemoCheckoutButton } from "@/components/checkout/demo-checkout-button";

const PAYMENT_METHODS = [
  {
    id: "flooz",
    name: "Flooz (Moov Togo)",
    icon: Phone,
    badgeFr: "Priorité Togo",
    badgeEn: "Togo priority",
    description: "Intégration marchande à activer après contractualisation.",
    descriptionEn: "Merchant integration will be activated after contracting.",
  },
  {
    id: "mixx",
    name: "Mixx by Yas (ex T-Money)",
    icon: Phone,
    badgeFr: "Priorité Togo",
    badgeEn: "Togo priority",
    description: "Intégration directe ou via agrégateur à valider.",
    descriptionEn: "Direct or aggregator integration to be validated.",
  },
  {
    id: "paygate",
    name: "PayGate Global",
    icon: CreditCard,
    badgeFr: "Candidat PSP",
    badgeEn: "PSP candidate",
    description: "Non disponible en démonstration.",
    descriptionEn: "Unavailable in demo mode.",
  },
  {
    id: "cinetpay",
    name: "CinetPay",
    icon: Wallet,
    badgeFr: "Candidat PSP",
    badgeEn: "PSP candidate",
    description: "Non disponible en démonstration.",
    descriptionEn: "Unavailable in demo mode.",
  },
];

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isEn = locale === "en";

  const steps = [
    { label: isEn ? "1. Cart" : "1. Panier", active: true, done: true },
    { label: isEn ? "2. Player UID" : "2. UID joueur", active: true, done: true },
    { label: isEn ? "3. Payment" : "3. Paiement", active: true, done: false },
  ];

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-sm text-muted-foreground"
      >
        <Link
          href={`/${locale}/games`}
          className="inline-flex items-center gap-1 font-medium hover:text-foreground transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          {t("common.games")}
        </Link>
        <span>/</span>
        <span className="font-semibold text-foreground">
          {t("checkout.title")}
        </span>
      </nav>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t("checkout.title")}
        </h1>
        <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {steps.map((step) => (
            <li
              key={step.label}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${
                step.done
                  ? "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-sky-300"
                  : "bg-blue-600 text-white shadow-sm"
              }`}
            >
              {step.done && <Check className="h-3.5 w-3.5" />}
              {step.label}
            </li>
          ))}
        </ol>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Order Summary */}
        <div className="lg:col-span-5">
          <CartSummary locale={locale} />
        </div>

        {/* Payment Method Selection */}
        <div className="space-y-5 lg:col-span-7">
          <div className="fs-card p-5 sm:p-6">
            <h2 className="mb-1.5 text-lg font-bold text-foreground">
              {t("checkout.paymentMethod")}
            </h2>
            <p className="mb-5 text-sm text-muted-foreground">
              {isEn
                ? "Real payments are not active yet. Methods below reflect the Togo launch plan."
                : "Les paiements réels ne sont pas encore actifs. Les moyens affichés reflètent le plan de lancement Togo."}
            </p>
            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="flex w-full cursor-not-allowed items-center gap-3.5 rounded-xl border border-border bg-muted/40 px-4 py-3.5 text-left opacity-80"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-foreground">
                          {method.name}
                        </span>
                        <span className="rounded-full bg-background px-2 py-0.5 text-[10px] font-semibold text-muted-foreground ring-1 ring-border">
                          {isEn ? method.badgeEn : method.badgeFr}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {isEn ? method.descriptionEn : method.description}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                      {isEn ? "Soon" : "Bientôt"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-blue-200/70 bg-blue-50/60 p-4 text-xs text-blue-900 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-sky-200">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
            <span>
              {isEn
                ? "Production rule: a customer account is required and delivery only starts after signed webhook / server payment confirmation."
                : "Règle de production : un compte client est requis et la livraison ne démarre qu’après confirmation serveur / webhook signé du paiement."}
            </span>
          </div>

          <DemoCheckoutButton locale={locale} />

          <button
            type="button"
            disabled
            className="fs-btn-secondary w-full cursor-not-allowed py-3.5 text-sm opacity-70"
          >
            {isEn
              ? "Real payment unavailable in demo mode"
              : "Paiement réel indisponible en mode démonstration"}
          </button>
        </div>
      </div>
    </main>
  );
}
