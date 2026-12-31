/**
 * FLEX SHOP — Notifications page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import { ArrowRight, Bell, CheckCircle, Clock, CreditCard } from "lucide-react";

const NOTIFICATIONS = [
  {
    id: "NTF-1001",
    title: "Commande livrée",
    titleEn: "Order delivered",
    body: "Votre commande FLEX-1001 (Free Fire - 319 Diamants) a été livrée avec succès.",
    bodyEn: "Your order FLEX-1001 (Free Fire - 319 Diamonds) has been delivered successfully.",
    date: "12 déc. 2024",
    dateEn: "Dec 12, 2024",
    read: true,
    type: "delivery",
  },
  {
    id: "NTF-1002",
    title: "Paiement confirmé",
    titleEn: "Payment confirmed",
    body: "Le paiement de votre commande FLEX-1002 a été confirmé par CinetPay.",
    bodyEn: "The payment for your order FLEX-1002 has been confirmed by CinetPay.",
    date: "10 déc. 2024",
    dateEn: "Dec 10, 2024",
    read: true,
    type: "payment",
  },
  {
    id: "NTF-1003",
    title: "Nouveau message de support",
    titleEn: "New support message",
    body: "Un agent a répondu à votre ticket #SUP-55 concernant votre achat de diamonds.",
    bodyEn: "An agent has replied to your ticket #SUP-55 regarding your diamond purchase.",
    date: "8 déc. 2024",
    dateEn: "Dec 8, 2024",
    read: false,
    type: "support",
  },
];

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function NotificationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  return (
    <main className="flex-1 max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            {t("notifications.title")}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Retrouvez ici l'historique de vos notifications de compte.
          </p>
        </div>
        <button
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg border border-transparent"
        >
          <CheckCircle className="w-4 h-4" />
          {t("notifications.markAllRead")}
        </button>
      </div>

      {NOTIFICATIONS.length === 0 ? (
        <div className="text-center py-20">
          <Bell className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
            {t("notifications.noNotifications")}
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Vous n'avez aucune notification pour le moment.
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-border shadow-sm overflow-hidden divide-y divide-border">
          {NOTIFICATIONS.map((ntf) => (
            <div key={ntf.id} className="px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  {ntf.type === "delivery" ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : ntf.type === "payment" ? (
                    <CreditCard className="w-5 h-5 text-green-500" />
                  ) : (
                    <Clock className="w-5 h-5 text-orange-500" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {isFr ? ntf.title : ntf.titleEn}
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                      {isFr ? ntf.body : ntf.bodyEn}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-slate-500 dark:text-slate-400">
                    {isFr ? ntf.date : ntf.dateEn}
                  </span>
                  {!ntf.read && (
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium">
                      <Bell className="w-3 h-3" />
                      Nouveau
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
