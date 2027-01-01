/**
 * FLEX SHOP — Notifications page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import { NotificationsList } from "./NotificationsList";

const NOTIFICATIONS = [
  {
    id: "NTF-1001",
    title: "Commande livrée",
    titleEn: "Order delivered",
    body: "Votre commande FLEX-1001 (Free Fire - 1060 Diamants) a été livrée avec succès (exemple).",
    bodyEn:
      "Your order FLEX-1001 (Free Fire - 1060 Diamonds) has been delivered successfully (example).",
    date: "12 déc. 2026",
    dateEn: "Dec 12, 2026",
    read: true,
    type: "delivery" as const,
  },
  {
    id: "NTF-1002",
    title: "Paiement confirmé",
    titleEn: "Payment confirmed",
    body: "Le paiement de votre commande FLEX-1002 a été confirmé (exemple).",
    bodyEn:
      "The payment for your order FLEX-1002 has been confirmed (example).",
    date: "10 déc. 2026",
    dateEn: "Dec 10, 2026",
    read: true,
    type: "payment" as const,
  },
  {
    id: "NTF-1003",
    title: "Nouveau message de support",
    titleEn: "New support message",
    body: "Un agent a répondu à votre ticket #SUP-55 (exemple).",
    bodyEn: "An agent has replied to your ticket #SUP-55 (example).",
    date: "8 déc. 2026",
    dateEn: "Dec 8, 2026",
    read: false,
    type: "support" as const,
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
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t("notifications.title")}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isFr
            ? "Retrouvez l’historique de vos alertes de compte (démo)."
            : "View your account notification history (demo)."}
        </p>
      </div>

      <NotificationsList
        locale={locale}
        markAllLabel={t("notifications.markAllRead")}
        emptyLabel={t("notifications.noNotifications")}
        initialItems={NOTIFICATIONS.map((n) => ({
          id: n.id,
          title: isFr ? n.title : n.titleEn,
          body: isFr ? n.body : n.bodyEn,
          date: isFr ? n.date : n.dateEn,
          read: n.read,
          type: n.type,
        }))}
      />
    </main>
  );
}
