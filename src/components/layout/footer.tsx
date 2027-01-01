import Link from "next/link";
import { Globe, ShieldCheck, Headphones } from "lucide-react";
import { FlexShopLogo } from "@/components/brand/flex-shop-logo";
import type { Locale } from "@/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const isEn = locale === "en";

  return (
    <footer className="border-t border-border bg-card/60 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href={`/${locale}`} className="inline-flex">
              <FlexShopLogo size="md" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {isEn
                ? "Digital gaming top-ups, gift cards, and subscriptions designed for Togo and West Africa."
                : "Recharges gaming, cartes cadeaux et abonnements numériques pensés pour le Togo et l’Afrique de l’Ouest."}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 font-medium">
                <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                Togo · XOF
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 font-medium">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                FR / EN
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">
              {isEn ? "Catalog" : "Catalogue"}
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href={`/${locale}/games`} className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                  {isEn ? "All games" : "Tous les jeux"}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/games/free-fire`} className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                  Free Fire
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/games/pubg-mobile`} className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                  PUBG Mobile
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/games/fortnite`} className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                  Fortnite
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">
              {isEn ? "Support" : "Assistance"}
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href={`/${locale}/faq`} className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/support`} className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                  {isEn ? "Support center" : "Centre d’aide"}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/ai/chat`} className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                  {isEn ? "AI Assistant (demo)" : "Assistant IA (démo)"}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/orders`} className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                  {isEn ? "Track orders" : "Suivre mes commandes"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">
              {isEn ? "Payments (planned)" : "Paiements (prévus)"}
            </h3>
            <div className="mb-4 flex flex-wrap gap-2">
              {["Flooz", "Mixx by Yas", "PayGate Global", "CinetPay"].map((name) => (
                <span
                  key={name}
                  className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground"
                >
                  {name}
                </span>
              ))}
            </div>
            <div className="flex items-start gap-2 rounded-xl border border-blue-200/70 bg-blue-50/70 p-3 text-xs text-blue-900 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-sky-200">
              <Headphones className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
              <span>
                {isEn
                  ? "Never share your game password. Only Player ID / UID is ever requested."
                  : "Ne partagez jamais le mot de passe de votre jeu. Seul l’UID est demandé."}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} FLEX SHOP. {isEn ? "Demo preview." : "Version de démonstration."}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href={`/${locale}/faq`} className="hover:text-foreground transition-colors">
              {isEn ? "Terms (planned)" : "CGU (à publier)"}
            </Link>
            <Link href={`/${locale}/faq`} className="hover:text-foreground transition-colors">
              {isEn ? "Privacy" : "Confidentialité"}
            </Link>
            <Link href={`/${locale}/support`} className="hover:text-foreground transition-colors">
              {isEn ? "Contact" : "Contact"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
