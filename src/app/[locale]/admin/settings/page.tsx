/**
 * FLEX SHOP — Admin settings with real configuration
 */
import { getTranslations } from "@/i18n/server";

export default async function AdminSettingsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const cinetpayConfigured = Boolean(process.env.CINETPAY_SECRET_KEY);
  const anthropicConfigured = Boolean(process.env.ANTHROPIC_API_KEY);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">{t("admin.settingsTitle")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {isFr ? "Configuration système et intégrations." : "System configuration and integrations."}
        </p>
      </div>

      <div className="space-y-4">
        {/* Supabase */}
        <div className="fs-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-foreground">Supabase</h3>
              <p className="text-sm text-muted-foreground">{isFr ? "Base de données et authentification" : "Database and authentication"}</p>
            </div>
            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
              supabaseConfigured
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                : "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
            }`}>
              {supabaseConfigured ? (isFr ? "Configuré" : "Configured") : (isFr ? "Non configuré" : "Not configured")}
            </span>
          </div>
          {!supabaseConfigured && (
            <div className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
              {isFr
                ? "Configurez NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY et SUPABASE_SERVICE_ROLE_KEY dans votre fichier .env"
                : "Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY in your .env file"}
            </div>
          )}
        </div>

        {/* CinetPay */}
        <div className="fs-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-foreground">CinetPay</h3>
              <p className="text-sm text-muted-foreground">{isFr ? "Paiement mobile money" : "Mobile money payment"}</p>
            </div>
            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
              cinetpayConfigured
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                : "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
            }`}>
              {cinetpayConfigured ? (isFr ? "Mode live" : "Live mode") : (isFr ? "Mode test" : "Test mode")}
            </span>
          </div>
          {!cinetpayConfigured && (
            <div className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
              {isFr
                ? "Configurez CINETPAY_SECRET_KEY et CINETPAY_WEBHOOK_SECRET dans votre fichier .env pour activer les paiements réels"
                : "Set CINETPAY_SECRET_KEY and CINETPAY_WEBHOOK_SECRET in your .env file to enable real payments"}
            </div>
          )}
        </div>

        {/* Anthropic */}
        <div className="fs-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-foreground">Anthropic (IA)</h3>
              <p className="text-sm text-muted-foreground">{isFr ? "Assistant IA pour le support" : "AI assistant for support"}</p>
            </div>
            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
              anthropicConfigured
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                : "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
            }`}>
              {anthropicConfigured ? (isFr ? "Configuré" : "Configured") : (isFr ? "Mode test" : "Test mode")}
            </span>
          </div>
          {!anthropicConfigured && (
            <div className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
              {isFr
                ? "Configurez ANTHROPIC_API_KEY dans votre fichier .env pour activer l'assistant IA réel"
                : "Set ANTHROPIC_API_KEY in your .env file to enable the real AI assistant"}
            </div>
          )}
        </div>
      </div>

      {/* Security best practices */}
      <div className="fs-card p-5">
        <h3 className="mb-3 font-bold text-foreground">{isFr ? "Bonnes pratiques de sécurité" : "Security best practices"}</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 dark:text-emerald-400">✓</span>
            <span>{isFr ? "Aucun secret dans Git" : "No secrets in Git"}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 dark:text-emerald-400">✓</span>
            <span>{isFr ? "RLS activé sur les tables sensibles" : "RLS enabled on sensitive tables"}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 dark:text-emerald-400">✓</span>
            <span>{isFr ? "Confirmation serveur pour les paiements (webhooks HMAC)" : "Server confirmation for payments (HMAC webhooks)"}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 dark:text-emerald-400">✓</span>
            <span>{isFr ? "Idempotency keys sur les mutations financières" : "Idempotency keys on financial mutations"}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 dark:text-amber-400">⚠</span>
            <span>{isFr ? "MFA admin à implémenter" : "Admin MFA to be implemented"}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 dark:text-amber-400">⚠</span>
            <span>{isFr ? "Rate limiting à configurer sur les endpoints sensibles" : "Rate limiting to be configured on sensitive endpoints"}</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
