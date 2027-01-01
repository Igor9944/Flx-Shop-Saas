/**
 * FLEX SHOP — FAQ page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { FAQList } from "./FAQList";

const FAQ_ITEMS = [
  {
    q: "Comment créer et vérifier mon compte FLEX SHOP ?",
    qEn: "How do I create and verify my FLEX SHOP account?",
    a: "Dans la version finale, vous créez un compte avec votre e-mail et un mot de passe, puis validez le lien reçu par e-mail avant de commander.",
    aEn: "In the final version, you sign up with your email and password, then confirm your email link before placing orders.",
  },
  {
    q: "Où trouver mon UID Free Fire / PUBG / autre jeu ?",
    qEn: "Where can I find my Free Fire / PUBG / other game UID?",
    a: "Ouvrez votre jeu, cliquez sur votre avatar/profil en haut à gauche : votre identifiant numérique (Player ID / UID) s’affiche sous votre pseudo.",
    aEn: "Open your game and tap your profile avatar in the top-left corner: your numeric Player ID / UID is displayed next to or below your nickname.",
  },
  {
    q: "Demandez-vous le mot de passe de mon compte de jeu ?",
    qEn: "Do you ever ask for my game account password?",
    a: "Jamais. FLEX SHOP ne demande que votre identifiant joueur (UID) ou votre adresse e-mail pour les cartes cadeaux.",
    aEn: "Never. FLEX SHOP only requests your Player ID / UID or your email address for gift cards.",
  },
  {
    q: "Quels moyens de paiement sont prévus au Togo ?",
    qEn: "Which payment methods are planned for Togo?",
    a: "Flooz et Mixx by Yas (ex T-Money) sont les priorités fonctionnelles au Togo. Aucun paiement réel n’est actif dans cette démonstration.",
    aEn: "Flooz and Mixx by Yas (formerly T-Money) are the launch priorities in Togo. Real payments are not active in this demo.",
  },
  {
    q: "Que faire si le pseudo affiché ne correspond pas à mon compte ?",
    qEn: "What if the displayed nickname does not match my account?",
    a: "Ne validez jamais le paiement : corrigez votre UID et relancez la vérification. En production, le paiement reste bloqué tant que vous n’avez pas confirmé.",
    aEn: "Never proceed to payment: correct your UID and verify again. In production, payment stays blocked until you confirm.",
  },
  {
    q: "Comment recevoir une carte cadeau par e-mail ?",
    qEn: "How do I receive a gift card by email?",
    a: "Après confirmation serveur du paiement, le code chiffré est associé à votre commande et envoyé à votre adresse e-mail vérifiée. Un renvoi restera possible sans racheter un second code.",
    aEn: "After server-side payment confirmation, the encrypted code is linked to your order and sent to your verified email. Resending will be possible without buying a second code.",
  },
  {
    q: "Est-ce que cette version traite de vraies commandes ?",
    qEn: "Does this demo process real orders?",
    a: "Non. Cette interface est une démonstration : les prix en XOF sont indicatifs et les fournisseurs restent à contractualiser.",
    aEn: "No. This interface is a demo: XOF prices are indicative and suppliers are yet to be contracted.",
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
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t("faq.title")}
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground sm:text-base">
          {t("faq.subtitle")}
        </p>
      </div>

      <FAQList
        locale={locale}
        items={FAQ_ITEMS.map((item) => ({
          question: isFr ? item.q : item.qEn,
          answer: isFr ? item.a : item.aEn,
        }))}
      />

      <div className="fs-card mt-8 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-foreground">
            {isFr ? "Vous n’avez pas trouvé votre réponse ?" : "Didn’t find your answer?"}
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {isFr
              ? "Consultez notre centre d’aide ou l’assistant IA (démo)."
              : "Visit our support center or try the AI assistant (demo)."}
          </p>
        </div>
        <Link href={`/${locale}/ai/chat`} className="fs-btn-primary shrink-0">
          <MessageCircle className="h-4 w-4" />
          {isFr ? "Ouvrir l’assistant" : "Open assistant"}
        </Link>
      </div>
    </main>
  );
}
