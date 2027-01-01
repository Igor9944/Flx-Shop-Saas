/**
 * FLEX SHOP — Admin support with real Supabase data
 */
import { createServiceClient } from "@/lib/supabase/service";
import { getTranslations } from "@/i18n/server";
import { Ticket, AlertCircle, Clock, CheckCircle2, XCircle } from "lucide-react";

export default async function AdminSupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  const service = createServiceClient();

  const { data: tickets } = await service
    .from("support_tickets")
    .select("*, profiles(first_name, last_name, email)")
    .order("created_at", { ascending: false })
    .limit(50);

  const stats = {
    open: tickets?.filter((t: any) => t.status === "open").length ?? 0,
    in_progress: tickets?.filter((t: any) => t.status === "in_progress").length ?? 0,
    resolved: tickets?.filter((t: any) => t.status === "resolved").length ?? 0,
    closed: tickets?.filter((t: any) => t.status === "closed").length ?? 0,
  };

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { label: string; className: string }> = {
      open: { label: isFr ? "Ouvert" : "Open", className: "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300" },
      in_progress: { label: isFr ? "En cours" : "In progress", className: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-sky-300" },
      resolved: { label: isFr ? "Résolu" : "Resolved", className: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300" },
      closed: { label: isFr ? "Fermé" : "Closed", className: "bg-gray-50 text-gray-700 dark:bg-gray-500/15 dark:text-gray-300" },
    };
    const badge = badges[status] || badges.open;
    return (
      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${badge.className}`}>
        {badge.label}
      </span>
    );
  };

  const getPriorityBadge = (priority: string) => {
    const colors: Record<string, string> = {
      critical: "bg-red-500 text-white",
      high: "bg-orange-500 text-white",
      medium: "bg-amber-500 text-white",
      low: "bg-gray-400 text-white",
    };
    const label: Record<string, string> = {
      critical: isFr ? "Critique" : "Critical",
      high: isFr ? "Haute" : "High",
      medium: isFr ? "Moyenne" : "Medium",
      low: isFr ? "Basse" : "Low",
    };
    return (
      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${colors[priority] || colors.medium}`}>
        {label[priority] || "Medium"}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">{t("admin.supportTitle")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {isFr ? "Gérez les tickets de support et les réponses." : "Manage support tickets and responses."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="fs-card p-5">
          <p className="text-xs font-medium text-muted-foreground">{isFr ? "Ouverts" : "Open"}</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{stats.open}</p>
        </div>
        <div className="fs-card p-5">
          <p className="text-xs font-medium text-muted-foreground">{isFr ? "En cours" : "In progress"}</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{stats.in_progress}</p>
        </div>
        <div className="fs-card p-5">
          <p className="text-xs font-medium text-muted-foreground">{isFr ? "Résolus" : "Resolved"}</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{stats.resolved}</p>
        </div>
        <div className="fs-card p-5">
          <p className="text-xs font-medium text-muted-foreground">{isFr ? "Fermés" : "Closed"}</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{stats.closed}</p>
        </div>
      </div>

      {tickets && tickets.length > 0 ? (
        <div className="fs-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <th className="px-6 py-3.5">ID</th>
                  <th className="px-6 py-3.5">{isFr ? "Sujet" : "Subject"}</th>
                  <th className="px-6 py-3.5">{isFr ? "Client" : "Customer"}</th>
                  <th className="px-6 py-3.5">{isFr ? "Priorité" : "Priority"}</th>
                  <th className="px-6 py-3.5">{t("common.status")}</th>
                  <th className="px-6 py-3.5">{isFr ? "Créé" : "Created"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {tickets.map((ticket: any) => (
                  <tr key={ticket.id} className="transition-colors hover:bg-muted/40">
                    <td className="px-6 py-4 font-mono text-xs font-semibold">{ticket.reference}</td>
                    <td className="px-6 py-4 font-semibold text-foreground">{ticket.subject}</td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {ticket.profiles?.email ?? "—"}
                    </td>
                    <td className="px-6 py-4">{getPriorityBadge(ticket.priority)}</td>
                    <td className="px-6 py-4">{getStatusBadge(ticket.status)}</td>
                    <td className="px-6 py-4 text-xs text-muted-foreground">
                      {new Date(ticket.created_at).toLocaleDateString(isFr ? "fr-FR" : "en-US")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="fs-card flex flex-col items-center justify-center py-12 text-center">
          <Ticket className="mb-3 h-12 w-12 text-muted-foreground/40" />
          <p className="text-sm font-medium text-muted-foreground">{t("admin.noData")}</p>
        </div>
      )}
    </div>
  );
}
