"use client";

import * as React from "react";
import { ArrowRight, Flame, Zap, Mail, TrendingUp } from "lucide-react";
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
      className="group relative block overflow-hidden rounded-2xl border border-blue-500/10 bg-slate-900/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/20"
    >
      {/* Image section */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-slate-950/20 transition-all group-hover:from-blue-950/80 group-hover:via-blue-950/30" />

        {/* Top badges */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/30 bg-slate-950/90 px-2.5 py-1 text-[11px] font-medium text-sky-200 backdrop-blur-sm">
            {deliveryType === "EMAIL_CODE" ? (
              <Mail className="h-3 w-3 text-sky-300" />
            ) : (
              <Zap className="h-3 w-3 text-sky-300" />
            )}
            {deliveryLabel}
          </span>
          {isPopular && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg shadow-orange-500/30">
              <Flame className="h-3 w-3" />
              {isEn ? "Hot" : "Populaire"}
            </span>
          )}
        </div>

        {/* Demo badge */}
        <span className="absolute bottom-3 right-3 rounded-full border border-blue-500/20 bg-slate-950/90 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-sky-300 backdrop-blur-sm">
          {isEn ? "Demo" : "Démo"}
        </span>

        {/* Hover glow effect */}
        <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-blue-600/30 blur-3xl" />
          <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-cyan-600/20 blur-3xl" />
        </div>
      </div>

      {/* Content section */}
      <div className="p-5">
        <h3 className="mb-3 line-clamp-2 min-h-[3rem] text-base font-semibold text-white transition-colors group-hover:text-sky-400">
          {displayName}
        </h3>
        
        <div className="flex items-center justify-between gap-3 border-t border-blue-500/10 pt-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold tracking-tight text-white">
              {formattedPrice}
            </span>
            <span className="text-xs font-semibold uppercase text-slate-400">
              {currency}
            </span>
          </div>
          
          <span className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-600/30 transition-all group-hover:shadow-xl group-hover:shadow-blue-600/40">
            {isEn ? "View" : "Choisir"}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
