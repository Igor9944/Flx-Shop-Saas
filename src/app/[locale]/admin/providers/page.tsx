/**
 * FLEX SHOP — Admin providers management
 * Server component (protected by admin layout).
 */
import { getTranslations } from "@/i18n/server";
import { ArrowRight, Shield, RefreshCw, AlertCircle } from "lucide-react";

const PROVIDERS = [
  { name: "CinetPay", type: "Paiement", mode: "Test", configured: false },
  { name: "PayGate", type: "Paiement", mode: "Test", configured: false },
  { name: "Mixx", type: "Paiement Mobile", mode: "Test", configured: false },
  { name: "Free Fire Lookup", type: "Référencement joueur", mode: "Test", configured: false },
];

export async function generateStaticParams() {
  return [];
}

export default async function AdminProvidersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
        {t("admin.providersTitle")}
      </h2>
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-border shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-border">
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {t("common.action")}
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {isFr ? "Fournisseur" : "Provider"}
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                Type
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                Mode
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {isFr ? "Configuré" : "Configured"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {PROVIDERS.map((provider) => (
              <tr
                key={provider.name}
                className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {provider.name}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                  {provider.type}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                  {provider.mode}
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium text-amber-500 bg-amber-100 dark:bg-amber-900/20">
                    <RefreshCw className="w-3 h-3 shrink-0" />
                    {isFr ? "Test — non connecté" : "Test — not connected"}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {isFr ? "Non configuré" : "Not configured"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/50 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
              {isFr ? "Mode test activé" : "Test mode enabled"}
            </p>
            <p className="text-sm text-amber-800 dark:text-amber-200">
              Aucun identifiant API réel n'est configuré. Les adaptateurs de
              paiement et de référencement fonctionnent en mode test clairement
              identifié : aucune transaction réelle n'est effectuée.
              Configurez les identifiants réels (CINETPAY_SECRET_KEY, etc.) en
              production.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
