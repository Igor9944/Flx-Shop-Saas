/**
 * FLEX SHOP — Support page with real ticket creation
 */
"use client";

import { use } from "react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { MessageSquare, AlertCircle, CheckCircle2, Send, Bot } from "lucide-react";
import { createTicketAction } from "@/app/actions/tickets";
import { useRouter } from "next/navigation";

export default function SupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const t = useTranslations("support");
  const tCommon = useTranslations("common");
  const isFr = locale === "fr";
  const router = useRouter();

  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    subject: "",
    description: "",
    category: "other" as "payment" | "product" | "account" | "delivery" | "other",
    orderId: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const result = await createTicketAction({
      subject: formData.subject,
      description: formData.description,
      category: formData.category,
      orderId: formData.orderId || undefined,
    });

    if (result.success) {
      router.push(`/${locale}/support/tickets`);
    } else {
      setError(result.error ?? "Erreur lors de la création du ticket.");
    }
    setSubmitting(false);
  };

  const faqItems = [
    {
      question: isFr ? "Comment recharger mon compte Free Fire ?" : "How do I top up my Free Fire account?",
      answer: isFr
        ? "Sélectionnez Free Fire dans le catalogue, choisissez le pack de diamants, entrez votre UID joueur, confirmez votre pseudo puis procédez au paiement."
        : "Select Free Fire from the catalog, choose a diamond pack, enter your Player UID, confirm your nickname, then proceed to payment.",
    },
    {
      question: isFr ? "Quels moyens de paiement acceptez-vous ?" : "What payment methods do you accept?",
      answer: isFr
        ? "Nous acceptons les paiements mobiles via CinetPay (Flooz, Mixx by Yas). D'autres moyens seront ajoutés prochainement."
        : "We accept mobile payments via CinetPay (Flooz, Mixx by Yas). More methods coming soon.",
    },
    {
      question: isFr ? "Combien de temps prend la livraison ?" : "How long does delivery take?",
      answer: isFr
        ? "Les recharges directes sont généralement livrées en moins de 5 minutes après confirmation du paiement. Les codes par email peuvent prendre jusqu'à 30 minutes."
        : "Direct top-ups are usually delivered within 5 minutes after payment confirmation. Email codes may take up to 30 minutes.",
    },
    {
      question: isFr ? "Je n'ai pas reçu ma commande. Que faire ?" : "I haven't received my order. What should I do?",
      answer: isFr
        ? "Vérifiez vos emails (y compris les spams). Si le problème persiste après 30 minutes, créez un ticket de support avec votre référence de commande."
        : "Check your emails (including spam). If the issue persists after 30 minutes, create a support ticket with your order reference.",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t("title")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isFr
            ? "Besoin d'aide ? Contactez notre équipe ou consultez la FAQ."
            : "Need help? Contact our team or browse the FAQ."}
        </p>
      </div>

      {/* Quick actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <button
          onClick={() => setShowForm(true)}
          className="fs-card fs-card-hover p-5 text-left"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400">
              <MessageSquare className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-foreground">{t("newTicket")}</p>
              <p className="text-xs text-muted-foreground">{t("newTicketDesc")}</p>
            </div>
          </div>
        </button>
        <a href={`/${locale}/faq`} className="fs-card fs-card-hover block p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
              <AlertCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-foreground">{t("faq")}</p>
              <p className="text-xs text-muted-foreground">{t("faqDesc")}</p>
            </div>
          </div>
        </a>
        <a href={`/${locale}/ai/chat`} className="fs-card fs-card-hover block p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400">
              <Bot className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-foreground">{isFr ? "Assistant IA" : "AI Assistant"}</p>
              <p className="text-xs text-muted-foreground">{isFr ? "Questions instantanées" : "Instant answers"}</p>
            </div>
          </div>
        </a>
      </div>

      {/* New ticket form */}
      {showForm && (
        <div className="fs-card p-6">
          <h2 className="mb-4 text-lg font-bold text-foreground">
            {isFr ? "Créer un ticket" : "Create a ticket"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-900 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <div>
              <label htmlFor="subject" className="mb-1 block text-sm font-medium">
                {isFr ? "Sujet" : "Subject"}
              </label>
              <input
                id="subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="fs-input"
                required
                minLength={5}
              />
            </div>
            <div>
              <label htmlFor="category" className="mb-1 block text-sm font-medium">
                {isFr ? "Catégorie" : "Category"}
              </label>
              <select
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                className="fs-input"
              >
                <option value="payment">{isFr ? "Paiement" : "Payment"}</option>
                <option value="product">{isFr ? "Produit" : "Product"}</option>
                <option value="account">{isFr ? "Compte" : "Account"}</option>
                <option value="delivery">{isFr ? "Livraison" : "Delivery"}</option>
                <option value="other">{isFr ? "Autre" : "Other"}</option>
              </select>
            </div>
            <div>
              <label htmlFor="orderId" className="mb-1 block text-sm font-medium">
                {isFr ? "Référence commande (optionnel)" : "Order reference (optional)"}
              </label>
              <input
                id="orderId"
                type="text"
                value={formData.orderId}
                onChange={(e) => setFormData({ ...formData, orderId: e.target.value })}
                className="fs-input"
                placeholder="FLEX-XXXXX"
              />
            </div>
            <div>
              <label htmlFor="description" className="mb-1 block text-sm font-medium">
                {isFr ? "Description" : "Description"}
              </label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="fs-input min-h-[120px] resize-y"
                required
                minLength={10}
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="fs-btn-secondary"
              >
                {tCommon("cancel")}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="fs-btn-primary"
              >
                <Send className="h-4 w-4" />
                {submitting ? (isFr ? "Envoi..." : "Sending...") : (isFr ? "Envoyer" : "Send")}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* FAQ */}
      <div>
        <h2 className="mb-4 text-lg font-bold text-foreground">{t("faq")}</h2>
        <div className="space-y-3">
          {faqItems.map((item, index) => (
            <details key={index} className="fs-card overflow-hidden">
              <summary className="cursor-pointer p-4 font-semibold text-foreground">
                {item.question}
              </summary>
              <div className="border-t border-border p-4 text-sm text-muted-foreground">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
