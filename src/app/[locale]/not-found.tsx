/**
 * FLEX SHOP — Not found page for locale routes
 */
import Link from "next/link";
import { ArrowLeft, AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-20">
      <div className="fs-card max-w-md p-8 text-center">
        <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400">
          <AlertCircle className="h-7 w-7" />
        </div>
        <h1 className="mb-2 text-2xl font-bold text-foreground">
          Page introuvable / Page not found
        </h1>
        <p className="mb-6 text-sm text-muted-foreground">
          La page demandée n’existe pas ou a été déplacée.
        </p>
        <Link href="/fr" className="fs-btn-primary">
          <ArrowLeft className="h-4 w-4" />
          Retour à l’accueil
        </Link>
      </div>
    </main>
  );
}
