import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { TicketDetailClient } from "./TicketDetailClient";

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ locale: string; ticketId: string }>;
}) {
  const { locale, ticketId } = await params;
  const isFr = locale === "fr";

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href={`/${locale}/support/tickets`}
        className="mb-5 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
        {isFr ? "Mes tickets" : "My tickets"}
      </Link>
      <TicketDetailClient
        locale={locale}
        ticketId={decodeURIComponent(ticketId)}
      />
    </main>
  );
}
