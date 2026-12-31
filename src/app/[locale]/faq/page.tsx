/**
 * FLEX SHOP — FAQ page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import { Search } from "lucide-react";
import FAQItem from "./FAQItem";

const FAQ_ITEMS = [
  {
    q: "Comment passer une commande ?",
    qEn: "How do I place an order?",
    a: "Choisissez un produit, ajoutez-le au panier, renseignez vos informations joueur, sélectionnez un mode de paiement et validez votre commande.",
    aEn: "Choose a product, add it to your cart, enter your player information, select a payment method and confirm your order.",
  },
  {
    q: "Quels modes de paiement sont acceptés ?",
    qEn: "What payment methods are accepted?",
    a: "Nous acceptons Mobile Money (TogoCell, Moov), CinetPay, PayGate, Mixx et les cartes bancaires.",
    aEn: "We accept Mobile Money (TogoCell, Moov), CinetPay, PayGate, Mixx and bank cards.",
  },
  {
    q: "Quel est le délai de livraison ?",
    qEn: "What is the delivery time?",
    a: "La plupart des produits sont livrés instantanément après confirmation du paiement. Certains peuvent prendre jusqu'à 24 heures.",
    aEn: "Most products are delivered instantly after payment confirmation. Some may take up to 24 hours.",
  },
  {
    q: "Comment suivre ma commande ?",
    qEn: "How can I track my order?",
    a: "Rendez-vous dans la section 'Mes commandes' de votre compte pour voir le statut en temps réel.",
    aEn: "Go to 'My Orders' in your account to see the status in real time.",
  },
  {
    q: "Puis-je demander un remboursement ?",
    qEn: "Can I request a refund?",
    a: "Oui, si la livraison n'a pas été effectuée sous 48h, vous pouvez demander un remboursement depuis votre espace client.",
    aEn: "Yes, if delivery has not been completed within 48h, you can request a refund from your client area.",
  },
  {
    q: "Est-ce que mes données sont sécurisées ?",
    qEn: "Is my data secure?",
    a: "Oui, toutes les données sont cryptées et nous ne stockons jamais vos informations de paiement.",
    aEn: "Yes, all data is encrypted and we never store your payment information.",
  },
];

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function FAQPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  return (
    <main className="flex-1 max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
          {t("faq.title")}
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          {t("faq.subtitle")}
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder={t("faq.searchPlaceholder")}
          className="w-full pl-9 pr-4 py-2.5 text-base text-slate-900 bg-transparent border border-slate-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100 transition-colors"
        />
      </div>

      <div className="mt-8 space-y-3">
        {FAQ_ITEMS.map((item, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-slate-800 rounded-xl border border-border shadow-sm overflow-hidden"
          >
            <FAQItem question={isFr ? item.q : item.qEn} answer={isFr ? item.a : item.aEn} />
          </div>
        ))}
      </div>
    </main>
  );
}
