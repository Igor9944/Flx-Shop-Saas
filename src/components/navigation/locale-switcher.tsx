"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { localeNames, localeFlags, type Locale } from "@/i18n";
import { Globe, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const SUPPORTED_LOCALES: Locale[] = ["fr", "en"];

export function LocaleSwitcher({
  locale,
  compact = false,
  className,
}: {
  locale: Locale;
  compact?: boolean;
  className?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("common");

  const handleLocaleChange = (newLocale: Locale) => {
    if (newLocale === locale) return;
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; samesite=lax`;
    const pathWithoutLocale = pathname.replace(/^\/(?:fr|en)(?=\/|$)/, "") || "";
    const search = typeof window !== "undefined" ? window.location.search : "";
    router.replace(`/${newLocale}${pathWithoutLocale}${search}`);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex h-9 items-center gap-1.5 rounded-xl border border-transparent px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
            className
          )}
          aria-label={t("language")}
        >
          <Globe className="h-4 w-4 shrink-0" />
          <span className="uppercase">{compact ? locale : `${localeFlags[locale]} ${locale.toUpperCase()}`}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[150px]">
        {SUPPORTED_LOCALES.map((l) => (
          <DropdownMenuItem
            key={l}
            onSelect={() => handleLocaleChange(l)}
            className={cn(
              "flex cursor-pointer items-center justify-between gap-2",
              l === locale && "bg-accent font-semibold text-accent-foreground"
            )}
          >
            <span className="flex items-center gap-2">
              <span>{localeFlags[l]}</span>
              <span>{localeNames[l]}</span>
            </span>
            {l === locale && <Check className="h-4 w-4 text-blue-600 dark:text-sky-400" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
