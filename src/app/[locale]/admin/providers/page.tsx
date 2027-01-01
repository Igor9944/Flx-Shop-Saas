/**
 * FLEX SHOP — Admin providers management
 * Server component (protected by admin layout).
 */
import { getTranslations } from "@/i18n/server";
import { RefreshCw, AlertCircle } from "lucide-react";

const PROVIDERS = [
  { name: "PayGate Global", typeFr: "Paiement Togo (Flooz / Mixx)", typeEn: "Togo Payment (Flooz / Mixx)", mode: "Sandbox", configured: false },
  { name: "Mixx by Yas", typeFr: "Paiement Mobile direct", typeEn: "Direct Mobile Money", mode: "Sandbox", configured: false },
  { name: "CinetPay", typeFr: "Agrégateur paiement", typeEn: "Payment aggregator", mode: "Sandbox", configured: false },
  { name: "Free Fire Lookup", typeFr: "Vérification UID joueur", typeEn: "Player UID lookup", mode: "Test", configured: false },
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
      <h2 className="text-xl font-bold text-foreground">
        {t("admin.providersTitle")}
      </h2>

      <div className="fs-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-6 py-3.5">{isFr ? "Fournisseur" : "Provider"}</th>
                <th className="px-6 py-3.5">Type</th>
                <th className="px-6 py-3.5">Mode</th>
                <th className="px-6 py-3.5">{isFr ? "Connexion" : "Connection"}</th>
                <th className="px-6 py-3.5 text-right">{isFr ? "Statut" : "Status"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {PROVIDERS.map((provider) => (
                <tr key={provider.name} className="transition-colors hover:bg-muted/40">
                  <td className="px-6 py-4 font-semibold text-foreground">
                    {provider.name}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {isFr ? provider.typeFr : provider.typeEn}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {provider.mode}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30">
                      <RefreshCw className="h-3 w-3 shrink-0" />
                      {isFr ? "Test — non connecté" : "Test — not connected"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-xs font-medium text-muted-foreground">
                    {provider.configured
                      ? isFr
                        ? "Configuré"
                        : "Configured"
                      : isFr
                        ? "Non configuré"
                        : "Not configured"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="fs-card border-amber-200 bg-amber-50/70 p-4 dark:border-amber-500/30 dark:bg-amber-500/10">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-amber-950 dark:text-amber-100">
              {isFr ? "Mode test activé" : "Test mode enabled"}
            </p>
            <p className="text-amber-900/90 dark:text-amber-200/90">
              {isFr
                ? "Aucun identifiant API réel n'est configuré. Les adaptateurs fonctionnent en mode test clairement identifié jusqu'à contractualisation et ajout des secrets côté serveur."
                : "No live API credentials are configured. Adapters run in clearly marked test mode until contracting and server-side secret configuration."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
