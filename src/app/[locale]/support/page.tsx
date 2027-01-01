/**
 * FLEX SHOP — Support page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, Headphones, Ticket, MessageCircle, HelpCircle } from "lucide-react";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function SupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  const cards = [
    {
      icon: Ticket,
      title: isFr ? "Mes tickets" : "My tickets",
      desc: isFr
        ? "Suivez ou ouvrez une demande d’assistance liée à une commande."
        : "Track or open a support request linked to an order.",
      cta: isFr ? "Voir les tickets" : "View tickets",
      href: `/${locale}/support/tickets`,
    },
    {
      icon: MessageCircle,
      title: isFr ? "Assistant IA (démo)" : "AI Assistant (demo)",
      desc: isFr
        ? "Posez vos questions sur le catalogue, les UID ou le suivi de commande."
        : "Ask questions about the catalog, UIDs or order tracking.",
      cta: isFr ? "Ouvrir le chat" : "Open chat",
      href: `/${locale}/ai/chat`,
    },
    {
      icon: HelpCircle,
      title: "FAQ",
      desc: isFr
        ? "Consultez les réponses rapides sur les recharges, paiements et régions."
        : "Browse quick answers about top-ups, payments and regions.",
      cta: isFr ? "Lire la FAQ" : "Read FAQ",
      href: `/${locale}/faq`,
    },
  ];

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-sky-300">
          {isFr ? "Support bilingue FR / EN" : "Bilingual support FR / EN"}
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
          {t("support.title")}
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          {t("support.subtitle")}
        </p>
      </div>

      <div className="mb-8 grid gap-5 md:grid-cols-3">
        {cards.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="fs-card fs-card-hover group flex flex-col p-6"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/15 dark:text-sky-400 dark:group-hover:bg-blue-500 dark:group-hover:text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h2 className="mb-1.5 text-lg font-bold text-foreground">
                {item.title}
              </h2>
              <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                {item.desc}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-sky-400">
                {item.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </div>

      <div className="fs-card overflow-hidden">
        <div className="border-b border-border p-6">
          <h2 className="text-lg font-bold text-foreground">
            {isFr ? "Assistance par e-mail (à confirmer avant ouverture)" : "Email support (confirmed before launch)"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {isFr
              ? "Les horaires et l’adresse officielle seront confirmés à la mise en service."
              : "Hours and official email address will be confirmed at launch."}
          </p>
        </div>
        <div className="flex items-center gap-4 p-6">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400">
            <Headphones className="h-6 w-6" />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground">
              {isFr ? "Contact prévu" : "Planned contact"}
            </p>
            <p className="font-mono text-sm text-muted-foreground">
              support@flexshop.tg
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
