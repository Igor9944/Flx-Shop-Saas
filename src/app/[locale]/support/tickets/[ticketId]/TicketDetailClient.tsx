"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Send, CheckCircle2, AlertCircle, ChevronLeft } from "lucide-react";
import { useTicketsStore } from "@/stores/tickets";

export function TicketDetailClient({
  locale,
  ticketId,
}: {
  locale: string;
  ticketId: string;
}) {
  const ticket = useTicketsStore((state) =>
    state.tickets.find((item) => item.id === ticketId)
  );
  const addReply = useTicketsStore((state) => state.addReply);
  const closeTicket = useTicketsStore((state) => state.closeTicket);
  const [reply, setReply] = useState("");
  const isFr = locale === "fr";

  if (!ticket) {
    return (
      <div className="fs-card mx-auto max-w-lg p-10 text-center">
        <AlertCircle className="mx-auto mb-3 h-10 w-10 text-muted-foreground/60" />
        <h1 className="text-xl font-bold text-foreground">
          {isFr ? "Ticket introuvable" : "Ticket not found"}
        </h1>
        <Link href={`/${locale}/support/tickets`} className="fs-btn-primary mt-6">
          <ChevronLeft className="h-4 w-4" />
          {isFr ? "Retour aux tickets" : "Back to tickets"}
        </Link>
      </div>
    );
  }

  function handleReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!reply.trim()) return;
    addReply(ticketId, reply.trim());
    setReply("");
  }

  return (
    <div className="space-y-5">
      <div className="fs-card flex flex-wrap items-start justify-between gap-4 p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-sm font-bold text-blue-600 dark:text-sky-400">
              {ticket.id}
            </span>
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              {ticket.category}
            </span>
            {ticket.orderRef && (
              <Link
                href={`/${locale}/orders/${ticket.orderRef}`}
                className="rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-blue-700 hover:underline dark:bg-blue-500/15 dark:text-sky-300"
              >
                {ticket.orderRef}
              </Link>
            )}
          </div>
          <h1 className="mt-2 text-xl font-bold text-foreground sm:text-2xl">
            {ticket.subject}
          </h1>
        </div>
        {ticket.status !== "closed" && (
          <button
            type="button"
            onClick={() => closeTicket(ticket.id)}
            className="fs-btn-secondary"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {isFr ? "Marquer résolu" : "Mark resolved"}
          </button>
        )}
      </div>

      <div className="fs-card overflow-hidden">
        <div className="max-h-[460px] space-y-4 overflow-y-auto bg-muted/30 p-5">
          {ticket.messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.sender === "customer" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                  msg.sender === "customer"
                    ? "rounded-br-sm bg-blue-600 text-white"
                    : "rounded-bl-sm border border-border bg-card text-foreground"
                }`}
              >
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider opacity-75">
                  {msg.sender === "customer"
                    ? isFr
                      ? "Vous"
                      : "You"
                    : isFr
                      ? "Support FLEX SHOP"
                      : "FLEX SHOP Support"}
                </p>
                <p className="whitespace-pre-line leading-relaxed">{msg.body}</p>
                <p className="mt-1.5 text-[10px] opacity-70">
                  {new Date(msg.createdAt).toLocaleString(
                    isFr ? "fr-FR" : "en-US",
                    { dateStyle: "short", timeStyle: "short" }
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleReply} className="border-t border-border bg-card p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder={
                isFr ? "Écrire une réponse..." : "Write a reply..."
              }
              className="fs-input flex-1"
            />
            <button
              type="submit"
              disabled={!reply.trim()}
              aria-label={isFr ? "Envoyer" : "Send"}
              className="fs-btn-primary shrink-0 px-4"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
