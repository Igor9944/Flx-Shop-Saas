"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { localeNames, localeFlags, Locale } from "@/i18n";
import { Globe } from "lucide-react";

const SUPPORTED_LOCALES: Locale[] = ["fr", "en"];

export function LocaleSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = useTranslations("common");

  const handleLocaleChange = (newLocale: string) => {
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    window.location.href = pathname;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="inline-flex items-center gap-2 rounded-md border border-transparent px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring transition-colors" aria-label={t("language")}>
          <Globe className="w-3 h-3" />
          <span>{localeFlags[locale]} {localeNames[locale]}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {SUPPORTED_LOCALES.map((l) => (
          <DropdownMenuItem
            key={l}
            onSelect={() => handleLocaleChange(l)}
            className={l === locale ? "font-medium bg-accent text-accent-foreground" : ""}
          >
            <span className="mr-2">{localeFlags[l]}</span>
            {localeNames[l]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
