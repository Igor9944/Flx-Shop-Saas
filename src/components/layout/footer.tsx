import Link from "next/link";
import { Globe, ShieldCheck, Headphones, Gamepad2, Zap, Heart, Twitter, Instagram, MessageCircle } from "lucide-react";
import { FlexShopLogo } from "@/components/brand/flex-shop-logo";
import type { Locale } from "@/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const isEn = locale === "en";

  return (
    <footer className="relative overflow-hidden border-t border-blue-500/15 bg-slate-950 text-slate-300">
      {/* Circuit pattern */}
      <div className="fs-circuit-bg absolute inset-0 opacity-20 pointer-events-none" />
      
      {/* Top neon line */}
      <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href={`/${locale}`} className="inline-flex transition-transform hover:scale-105">
              <FlexShopLogo size="md" variant="dark" />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-400">
              {isEn
                ? "Digital gaming top-ups, gift cards, and subscriptions designed for Togo and West Africa."
                : "Recharges gaming, cartes cadeaux et abonnements numériques pensés pour le Togo et l'Afrique de l'Ouest."}
            </p>
            
            {/* Badges */}
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1.5 text-xs font-medium text-sky-300 backdrop-blur-sm">
                <Globe className="h-3.5 w-3.5" />
                Togo · XOF
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5" />
                FR / EN
              </span>
            </div>

            {/* Social links */}
            <div className="mt-8 flex gap-3">
              {[
                { icon: MessageCircle, href: "#", label: "WhatsApp" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Twitter, href: "#", label: "Twitter" },
              ].map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/5 text-slate-400 transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-sky-400 hover:scale-110"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Catalog */}
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
              <Gamepad2 className="h-4 w-4 text-sky-400" />
              {isEn ? "Catalog" : "Catalogue"}
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: isEn ? "All games" : "Tous les jeux", href: `/${locale}/games` },
                { label: "Free Fire", href: `/${locale}/games/free-fire` },
                { label: "PUBG Mobile", href: `/${locale}/games/pubg-mobile` },
                { label: "Fortnite", href: `/${locale}/games/fortnite` },
                { label: "COD Mobile", href: `/${locale}/games/cod-mobile` },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-sky-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
              <Headphones className="h-4 w-4 text-sky-400" />
              {isEn ? "Support" : "Assistance"}
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: "FAQ", href: `/${locale}/faq` },
                { label: isEn ? "Support center" : "Centre d'aide", href: `/${locale}/support` },
                { label: isEn ? "AI Assistant" : "Assistant IA", href: `/${locale}/ai/chat` },
                { label: isEn ? "Track orders" : "Suivre mes commandes", href: `/${locale}/orders` },
                { label: isEn ? "Contact" : "Contact", href: `/${locale}/support` },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-sky-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Payments */}
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
              <Zap className="h-4 w-4 text-sky-400" />
              {isEn ? "Payments" : "Paiements"}
            </h3>
            <div className="mb-6 flex flex-wrap gap-2">
              {["Flooz", "Mixx", "CinetPay"].map((name) => (
                <span
                  key={name}
                  className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-1.5 text-xs font-medium text-sky-300 backdrop-blur-sm"
                >
                  {name}
                </span>
              ))}
            </div>
            <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-4 text-xs text-sky-200 backdrop-blur-sm">
              <Headphones className="mb-2 h-4 w-4 text-sky-400" />
              <p>
                {isEn
                  ? "Never share your game password. Only UID is requested."
                  : "Ne partagez jamais votre mot de passe de jeu. Seul l'UID est demandé."}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-blue-500/15 pt-8 sm:flex-row">
          <p className="flex items-center gap-1 text-xs text-slate-500">
            © {new Date().getFullYear()} FLEX SHOP. {isEn ? "Made with" : "Fait avec"} <Heart className="h-3 w-3 fill-red-500 text-red-500" /> {isEn ? "in Togo" : "au Togo"}
          </p>
          <div className="flex flex-wrap items-center gap-6 text-xs">
            <Link href={`/${locale}/faq`} className="transition-colors hover:text-sky-400">
              {isEn ? "Terms" : "CGU"}
            </Link>
            <Link href={`/${locale}/faq`} className="transition-colors hover:text-sky-400">
              {isEn ? "Privacy" : "Confidentialité"}
            </Link>
            <Link href={`/${locale}/support`} className="transition-colors hover:text-sky-400">
              {isEn ? "Contact" : "Contact"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
