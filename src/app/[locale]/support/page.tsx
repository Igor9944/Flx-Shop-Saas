/**
 * FLEX SHOP — Support page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, Mail, Headphones, Ticket, MessageCircle, HelpCircle } from "lucide-react";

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

  return (
    <main className="flex-1 max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">
          {t("support.title")}
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          {t("support.subtitle")}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-8">
        {[
          {
            icon: Ticket,
            title: "Ouvrir un ticket",
            titleEn: "Open a ticket",
            desc: "Contactez notre équipe d'assistance pour toute question.",
            descEn: "Contact our support team for any question.",
            href: "/support/tickets",
          },
          {
            icon: MessageCircle,
            title: "Discussion IA",
            titleEn: "AI Chat",
            desc: "Posez vos questions à notre assistant virtuel.",
            descEn: "Ask our virtual assistant your questions.",
            href: "/ai/chat",
          },
          {
            icon: HelpCircle,
            title: "FAQ",
            titleEn: "FAQ",
            desc: "Trouvez des réponses à vos questions courantes.",
            descEn: "Find answers to common questions.",
            href: "/faq",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
              <item.icon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
              {item.title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              {item.desc}
            </p>
            <Link
              href={item.href}
              className="text-sm font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400 flex items-center gap-1"
            >
              Voir <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Temps de réponse moyen
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Notre équipe répond généralement en moins de 2 heures.
          </p>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Support par email
              </div>
              <div className="text-sm text-slate-500">
                support@flexshop.tg
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
