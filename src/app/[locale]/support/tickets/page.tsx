/**
 * FLEX SHOP — Support tickets page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, Ticket, Clock, CheckCircle } from "lucide-react";

const TICKETS = [
  {
    id: "SUP-55",
    subject: "Diamants Free Fire non reçus",
    subjectEn: "Free Fire diamonds not received",
    status: "in_progress",
    statusLabel: "En cours",
    statusLabelEn: "In progress",
    createdAt: "8 déc. 2024",
    createdAtEn: "Dec 8, 2024",
    lastMessage: "Un agent traite votre demande. Délai estimé : 24h.",
    lastMessageEn: "An agent is processing your request. Estimated delay: 24h.",
  },
  {
    id: "SUP-42",
    subject: "Remboursement commande PUBG",
    subjectEn: "Refund for PUBG order",
    status: "closed",
    statusLabel: "Fermé",
    statusLabelEn: "Closed",
    createdAt: "30 nov. 2024",
    createdAtEn: "Nov 30, 2024",
    lastMessage: "Remboursement effectué le 2 déc. 2024.",
    lastMessageEn: "Refund processed on Dec 2, 2024.",
  },
];

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function SupportTicketsPage({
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
            {t("support.tickets.title")}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Suivez l'état de vos demandes d'assistance.
          </p>
        </div>
        <Link
          href="/support"
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-900/30"
        >
          <Ticket className="w-4 h-4" />
          {t("support.tickets.openTicket")}
        </Link>
      </div>

      {TICKETS.length === 0 ? (
        <div className="text-center py-20">
          <Ticket className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
            {t("support.tickets.noTickets")}
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Vous n'avez ouvert aucun ticket de support pour le moment.
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-border shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-border">
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {t("common.action")}
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {t("support.tickets.subject")}
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {t("support.tickets.status")}
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {t("support.tickets.createdAt")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {TICKETS.map((ticket) => (
                <tr
                  key={ticket.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <Link
                      href={`/support/tickets/${ticket.id}`}
                      className="text-sm font-medium text-slate-900 dark:text-slate-100 hover:underline"
                    >
                      {ticket.id}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                    {isFr ? ticket.subject : ticket.subjectEn}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      ticket.status === "closed"
                        ? "text-green-500 bg-green-100 dark:bg-green-900/20"
                        : ticket.status === "in_progress"
                        ? "text-orange-500 bg-orange-100 dark:bg-orange-900/20"
                        : "text-slate-500 bg-slate-100 dark:bg-slate-700/30"
                    }`}>
                      {isFr ? ticket.statusLabel : ticket.statusLabelEn}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">
                    {isFr ? ticket.createdAt : ticket.createdAtEn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
