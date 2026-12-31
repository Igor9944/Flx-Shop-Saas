/**
 * FLEX SHOP — Checkout page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, CreditCard, Phone, Wallet, ShieldCheck, Info } from "lucide-react";

const PAYMENT_METHODS = [
  {
    id: "mobile_money",
    name: "Mobile Money",
    nameEn: "Mobile Money",
    icon: Phone,
    description: "Paiement via Mobile Money (TogoCell, Moov, etc.)",
    descriptionEn: "Pay via Mobile Money (TogoCell, Moov, etc.)",
  },
  {
    id: "cinetpay",
    name: "CinetPay",
    nameEn: "CinetPay",
    icon: Wallet,
    description: "Paiement par carte bancaire via CinetPay",
    descriptionEn: "Bank card payment via CinetPay",
  },
  {
    id: "paygate",
    name: "PayGate",
    nameEn: "PayGate",
    icon: CreditCard,
    description: "Paiement par carte bancaire via PayGate",
    descriptionEn: "Bank card payment via PayGate",
  },
  {
    id: "mixx",
    name: "Mixx",
    nameEn: "Mixx",
    icon: Wallet,
    description: "Paiement via Mixx",
    descriptionEn: "Pay via Mixx",
  },
];

const CART_ITEMS = [
  {
    id: "1",
    name: "Free Fire - 319 Diamants",
    nameEn: "Free Fire - 319 Diamonds",
    price: 2500,
    currency: "XOF",
    quantity: 1,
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

  const subtotal = CART_ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = 0;
  const total = subtotal + tax;

  return (
    <main className="flex-1 max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-2">
        <Link
          href="/"
          className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          <ArrowRight className="w-4 h-4 mr-1" />
          {t("common.home")}
        </Link>
        <span className="text-sm text-slate-400">/</span>
        <span className="text-sm font-medium text-slate-900 dark:text-slate-100">{t("checkout.title")}</span>
      </div>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-8">
        {t("checkout.title")}
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Order Summary */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
              {t("checkout.orderSummary")}
            </h2>
            <div className="space-y-4">
              {CART_ITEMS.map((item) => (
                <div key={item.id} className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-700 flex-shrink-0 flex items-center justify-center overflow-hidden">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400 truncate">
                      {item.name}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-slate-900 dark:text-slate-100">{item.name}</div>
                    <div className="text-sm text-slate-500">
                      {item.quantity} x {item.price} {item.currency}
                    </div>
                  </div>
                </div>
              ))}
              <div className="pt-4 border-t border-border space-y-2">
                <div className="flex justify-between text-sm text-slate-600">
                  <span>{t("checkout.subtotal")}</span>
                  <span>{subtotal} XOF</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>{t("checkout.tax")}</span>
                  <span>{tax} XOF</span>
                </div>
                <div className="flex justify-between text-base font-bold text-slate-900 dark:text-slate-100">
                  <span>{t("checkout.total")}</span>
                  <span>{total} XOF</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">
              Informations joueur
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  ID joueur / UID
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 text-base text-slate-900 bg-transparent border border-slate-300 rounded-md focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                  placeholder="Entrez votre ID joueur"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Nom d'utilisateur du jeu
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 text-base text-slate-900 bg-transparent border border-slate-300 rounded-md focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                  placeholder="Entrez votre pseudo"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Serveur
                </label>
                <select
                  className="w-full px-3 py-2 text-base text-slate-900 bg-transparent border border-slate-300 rounded-md focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100"
                >
                  <option>Sélectionner un serveur</option>
                  <option>Serveur 1</option>
                  <option>Serveur 2</option>
                  <option>Serveur 3</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method Selection */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
              {t("checkout.paymentMethod")}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
              {t("checkout.selectPaymentMethod")}
            </p>
            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => (
                <button
                  key={method.id}
                  className="flex items-center gap-4 px-4 py-3 rounded-lg border border-slate-300 bg-white hover:border-orange-500 hover:bg-orange-50 dark:border-slate-600 dark:bg-slate-700 dark:hover:border-orange-400 dark:hover:bg-orange-900/20 transition-all text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 dark:bg-slate-600 dark:text-slate-300">
                    <method.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100">{method.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{method.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">
              Conditions
            </h3>
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                className="mt-1 h-4 w-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500 dark:border-slate-600"
              />
              <label
                htmlFor="terms"
                className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
              >
                {t("checkout.termsAgreement")}
              </label>
            </div>
            <p className="mt-3 text-xs text-red-500 dark:text-red-400">
              {t("checkout.agreeRequired")}
            </p>
          </div>

          <button
            className="flex w-full justify-center py-4 px-6 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-orange-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={true}
          >
            {t("checkout.placeOrder")}
          </button>
        </div>
      </div>
    </main>
  );
}
