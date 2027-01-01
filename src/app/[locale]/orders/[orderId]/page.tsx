import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { OrderDetailClient } from "./OrderDetailClient";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ locale: string; orderId: string }>;
}) {
  const { locale, orderId } = await params;
  const isFr = locale === "fr";

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href={`/${locale}/orders`}
        className="mb-5 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors print:hidden"
      >
        <ChevronLeft className="h-4 w-4" />
        {isFr ? "Mes commandes" : "My orders"}
      </Link>
      <OrderDetailClient locale={locale} orderId={decodeURIComponent(orderId)} />
    </main>
  );
}
