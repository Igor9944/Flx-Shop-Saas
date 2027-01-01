"use client";

import * as React from "react";
import { ArrowRight, Flame, Zap, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { DeliveryType } from "@/lib/catalog";

interface ProductCardProps {
  id: string;
  name: string;
  nameEn?: string;
  price: number;
  currency: string;
  image: string;
  gameSlug: string;
  productSlug: string;
  locale?: string;
  isPopular?: boolean;
  deliveryType?: DeliveryType;
}

export function ProductCard({
  name,
  nameEn,
  price,
  currency,
  image,
  gameSlug,
  productSlug,
  locale = "fr",
  isPopular = false,
  deliveryType = "DIRECT_TOPUP",
}: ProductCardProps) {
  const isEn = locale === "en";
  const displayName = isEn && nameEn ? nameEn : name;
  const formattedPrice = price.toLocaleString(isEn ? "en-US" : "fr-FR");

  const deliveryLabel =
    deliveryType === "EMAIL_CODE"
      ? isEn
        ? "Code by email"
        : "Code e-mail"
      : isEn
        ? "Direct top-up"
        : "Recharge directe";

  return (
    <Link
      href={`/${locale}/games/${gameSlug}/${productSlug}`}
      aria-label={isEn ? `View ${displayName}` : `Voir ${displayName}`}
      className="fs-card fs-card-hover group flex h-full flex-col overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/25" />

        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-slate-950/70 px-2.5 py-1 text-[11px] font-medium text-sky-100 backdrop-blur-sm">
            {deliveryType === "EMAIL_CODE" ? (
              <Mail className="h-3 w-3 text-sky-300" />
            ) : (
              <Zap className="h-3 w-3 text-sky-300" />
            )}
            {deliveryLabel}
          </span>
          {isPopular && (
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-600/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-md shadow-blue-600/30">
              <Flame className="h-3 w-3" />
              {isEn ? "Popular" : "Populaire"}
            </span>
          )}
        </div>

        <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-slate-950/70 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-200 backdrop-blur-sm">
          {isEn ? "Demo" : "Démo"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-3 line-clamp-2 text-base font-semibold text-foreground transition-colors group-hover:text-blue-600 dark:group-hover:text-sky-400">
          {displayName}
        </h3>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-bold tracking-tight text-foreground">
              {formattedPrice}
            </span>
            <span className="text-xs font-semibold uppercase text-muted-foreground">
              {currency}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/15 dark:text-sky-300 dark:group-hover:bg-blue-500 dark:group-hover:text-white">
            {isEn ? "View" : "Choisir"}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
