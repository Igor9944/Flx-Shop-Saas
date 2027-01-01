/**
 * FLEX SHOP — Transactions page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, Wallet, CreditCard, Phone } from "lucide-react";

const TRANSACTIONS = [
  {
    id: "TRX-1001",
    date: "12 déc. 2026",
    dateEn: "Dec 12, 2026",
    type: "payment",
    typeLabel: "Paiement",
    typeLabelEn: "Payment",
    amount: 7500,
    currency: "XOF",
    status: "completed" as const,
    statusLabel: "Réussie",
    statusLabelEn: "Successful",
    method: "Flooz (démo)",
  },
  {
    id: "TRX-1002",
    date: "10 déc. 2026",
    dateEn: "Dec 10, 2026",
    type: "payment",
    typeLabel: "Paiement",
    typeLabelEn: "Payment",
    amount: 4500,
    currency: "XOF",
    status: "completed" as const,
    statusLabel: "Réussie",
    statusLabelEn: "Successful",
    method: "Mixx by Yas (démo)",
  },
  {
    id: "TRX-1003",
    date: "8 déc. 2026",
    dateEn: "Dec 8, 2026",
    type: "refund",
    typeLabel: "Remboursement",
    typeLabelEn: "Refund",
    amount: -4500,
    currency: "XOF",
    status: "completed" as const,
    statusLabel: "Réussie",
    statusLabelEn: "Successful",
    method: "PayGate (démo)",
  },
  {
    id: "TRX-1004",
    date: "5 déc. 2026",
    dateEn: "Dec 5, 2026",
    type: "payment",
    typeLabel: "Paiement",
    typeLabelEn: "Payment",
    amount: 2500,
    currency: "XOF",
    status: "pending" as const,
    statusLabel: "En attente",
    statusLabelEn: "Pending",
    method: "Mixx by Yas (démo)",
  },
];

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function TransactionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {t("transactions.title")}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isFr
              ? "Historique de démonstration de vos paiements et remboursements."
              : "Demo history of your payments and refunds."}
          </p>
        </div>
        <Link href={`/${locale}/games`} className="fs-btn-primary self-start sm:self-auto">
          {isFr ? "Nouvelle commande" : "New order"}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {TRANSACTIONS.length === 0 ? (
        <div className="fs-card py-20 text-center">
          <Wallet className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
          <h2 className="mb-2 text-lg font-medium text-foreground">
            {t("transactions.noTransactions")}
          </h2>
        </div>
      ) : (
        <>
          {/* Mobile Cards */}
          <div className="space-y-3 md:hidden">
            {TRANSACTIONS.map((tx) => (
              <div key={tx.id} className="fs-card flex items-center justify-between gap-3 p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400">
                    {tx.method.toLowerCase().includes("paygate") ? (
                      <CreditCard className="h-4 w-4" />
                    ) : (
                      <Phone className="h-4 w-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {tx.method}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {isFr ? tx.typeLabel : tx.typeLabelEn} ·{" "}
                      {isFr ? tx.date : tx.dateEn}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-foreground">
                    {tx.amount < 0 ? "-" : "+"}
                    {Math.abs(tx.amount).toLocaleString(isFr ? "fr-FR" : "en-US")}{" "}
                    {tx.currency}
                  </p>
                  <span
                    className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      tx.status === "completed"
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                        : "bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
                    }`}
                  >
                    {isFr ? tx.statusLabel : tx.statusLabelEn}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="fs-card hidden overflow-hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <th className="px-6 py-3.5">{isFr ? "Référence" : "Reference"}</th>
                    <th className="px-6 py-3.5">{isFr ? "Moyen" : "Method"}</th>
                    <th className="px-6 py-3.5">{t("transactions.transactionDate")}</th>
                    <th className="px-6 py-3.5">{t("transactions.type")}</th>
                    <th className="px-6 py-3.5 text-right">{t("transactions.amount")}</th>
                    <th className="px-6 py-3.5 text-right">{t("transactions.status")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {TRANSACTIONS.map((tx) => (
                    <tr key={tx.id} className="transition-colors hover:bg-muted/40">
                      <td className="px-6 py-4 font-mono font-semibold text-foreground">
                        {tx.id}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-foreground">
                          {tx.method.toLowerCase().includes("paygate") ? (
                            <CreditCard className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <Phone className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                          )}
                          <span>{tx.method}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {isFr ? tx.date : tx.dateEn}
                      </td>
                      <td className="px-6 py-4 text-foreground">
                        {isFr ? tx.typeLabel : tx.typeLabelEn}
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-foreground">
                        {tx.amount < 0 ? "-" : "+"}
                        {Math.abs(tx.amount).toLocaleString(isFr ? "fr-FR" : "en-US")}{" "}
                        {tx.currency}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            tx.status === "completed"
                              ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30"
                              : "bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30"
                          }`}
                        >
                          {isFr ? tx.statusLabel : tx.statusLabelEn}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
