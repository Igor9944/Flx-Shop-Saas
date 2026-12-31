"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronLeft } from "lucide-react";

interface PageShellProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  href?: string;
  titleLabel?: string;
  className?: string;
}

export function PageShell({
  children,
  title,
  subtitle,
  href,
  titleLabel,
  className,
}: PageShellProps) {
  return (
    <section className={className}>
      {href && (
        <div className="mb-6 flex items-center gap-2">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            {titleLabel}
          </Link>
        </div>
      )}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mb-2">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-slate-600 dark:text-slate-300">{subtitle}</p>
        )}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    </section>
  );
}
