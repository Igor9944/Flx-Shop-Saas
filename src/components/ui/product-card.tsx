"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Flame, CreditCard } from "lucide-react";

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
  paymentMethod?: string;
}

export function ProductCard({
  id,
  name,
  nameEn,
  price,
  currency,
  image,
  gameSlug,
  productSlug,
  locale = "fr",
  isPopular = false,
  paymentMethod,
}: ProductCardProps) {
  const displayName = locale === "en" && nameEn ? nameEn : name;
  const isRTL = false;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      className={[
        "group relative block rounded-2xl overflow-hidden border border-border bg-white dark:bg-slate-800 shadow-sm hover:shadow-xl transition-all duration-300",
      ].join(" ")}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={image}
          alt={displayName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          {isPopular && (
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-orange-500/90 px-3 py-1 text-xs font-bold text-white uppercase tracking-wider shadow-lg shadow-orange-500/30">
              <Flame className="w-3 h-3" />
              {locale === "en" ? "Popular" : "Populaire"}
            </span>
          )}
          <div className="flex items-end justify-between gap-2">
            <span className="text-xl font-bold text-white">
              {price}
            </span>
            <span className="text-sm font-medium text-orange-100">{currency}</span>
          </div>
        </div>
        <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-xs text-white backdrop-blur">
          <CreditCard className="w-3 h-3" />
          {paymentMethod || (locale === "en" ? "Mobile Money" : "Mobile Money")}
        </div>
        <button
          aria-label={`Acheter ${displayName}`}
          className="absolute bottom-0 left-0 right-0 h-12 bg-orange-600 flex items-center justify-center gap-2 text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-orange-500/40 hover:bg-orange-700 transition-all duration-200"
        >
          {locale === "en" ? "Buy" : "Acheter"} <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2 line-clamp-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
          {displayName}
        </h3>
        <div className="flex items-baseline gap-1 text-slate-600 dark:text-slate-400">
          <span className="text-lg font-bold text-slate-900 dark:text-slate-100">{price}</span>
          <span className="text-sm font-medium">{currency}</span>
        </div>
      </div>
    </motion.div>
  );
}
