"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Ticket, Plus, X, ArrowRight, AlertCircle } from "lucide-react";
import {
  useTicketsStore,
  type TicketPriority,
  type TicketStatus,
} from "@/stores/tickets";
import { useDemoOrdersStore } from "@/stores/demo-orders";

const STATUS_BADGE: Record<TicketStatus, string> = {
  open: "bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30",
  in_progress:
    "bg-blue-50 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-sky-300 dark:ring-blue-500/30",
  closed:
    "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30",
};

export function TicketsClient({
  locale,
  initialOrderRef = "",
}: {
  locale: string;
  initialOrderRef?: string;
}) {
  const router = useRouter();
  const tickets = useTicketsStore((state) => state.tickets);
  const createTicket = useTicketsStore((state) => state.createTicket);
  const orders = useDemoOrdersStore((state) => state.orders);
  const isFr = locale === "fr";

  const [showForm, setShowForm] = useState(Boolean(initialOrderRef));
  const [subject, setSubject] = useState(
    initialOrderRef
      ? isFr
        ? `Demande concernant la commande ${initialOrderRef}`
        : `Request about order ${initialOrderRef}`
      : ""
  );
  const [category, setCategory] = useState("Livraison");
  const [priority, setPriority] = useState<TicketPriority>("medium");
  const [orderRef, setOrderRef] = useState(initialOrderRef);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (subject.trim().length < 4) {
      setError(
        isFr
          ? "Veuillez saisir un sujet (minimum 4 caractères)."
          : "Please enter a subject (at least 4 characters)."
      );
      return;
    }
    if (message.trim().length < 8) {
      setError(
        isFr
          ? "Veuillez décrire votre demande (minimum 8 caractères)."
          : "Please describe your request (at least 8 characters)."
      );
      return;
    }

    const created = createTicket({
      subject: subject.trim(),
      category,
      priority,
      orderRef,
      message: message.trim(),
    });
    setSubject("");
    setMessage("");
    setShowForm(false);
    router.push(`/${locale}/support/tickets/${created.id}`);
  }

  const statusLabel = (status: TicketStatus) => {
    if (status === "closed") return isFr ? "Fermé" : "Closed";
    if (status === "in_progress") return isFr ? "En cours" : "In progress";
    return isFr ? "Ouvert" : "Open";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-medium text-muted-foreground">
          {tickets.length} {isFr ? "ticket(s) (démo locale)" : "ticket(s) (local demo)"}
        </span>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="fs-btn-primary"
        >
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm
            ? isFr
              ? "Fermer le formulaire"
              : "Close form"
            : isFr
              ? "Ouvrir un nouveau ticket"
              : "Open a new ticket"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="fs-card space-y-4 p-6" noValidate>
          <h2 className="text-lg font-bold text-foreground">
            {isFr ? "Créer un ticket d’assistance" : "Create a support ticket"}
          </h2>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="tk-order" className="mb-1.5 block text-sm font-medium text-foreground">
                {isFr ? "Commande liée" : "Linked order"}
              </label>
              <select
                id="tk-order"
                value={orderRef}
                onChange={(e) => setOrderRef(e.target.value)}
                className="fs-input"
              >
                <option value="">{isFr ? "Aucune" : "None"}</option>
                {orders.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.id} — {o.total} {o.currency}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="tk-cat" className="mb-1.5 block text-sm font-medium text-foreground">
                {isFr ? "Catégorie" : "Category"}
              </label>
              <select
                id="tk-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="fs-input"
              >
                <option value="Livraison">{isFr ? "Livraison" : "Delivery"}</option>
                <option value="Paiement">{isFr ? "Paiement" : "Payment"}</option>
                <option value="UID">{isFr ? "Vérification UID" : "UID check"}</option>
                <option value="Catalogue">{isFr ? "Catalogue / Région" : "Catalog / Region"}</option>
              </select>
            </div>
            <div>
              <label htmlFor="tk-prio" className="mb-1.5 block text-sm font-medium text-foreground">
                {isFr ? "Priorité" : "Priority"}
              </label>
              <select
                id="tk-prio"
                value={priority}
                onChange={(e) => setPriority(e.target.value as TicketPriority)}
                className="fs-input"
              >
                <option value="low">{isFr ? "Basse" : "Low"}</option>
                <option value="medium">{isFr ? "Moyenne" : "Medium"}</option>
                <option value="high">{isFr ? "Haute" : "High"}</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="tk-subject" className="mb-1.5 block text-sm font-medium text-foreground">
              {isFr ? "Sujet" : "Subject"}
            </label>
            <input
              id="tk-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={
                isFr ? "Ex. : Recharge en attente..." : "e.g. Top-up pending..."
              }
              className="fs-input"
            />
          </div>

          <div>
            <label htmlFor="tk-message" className="mb-1.5 block text-sm font-medium text-foreground">
              Message
            </label>
            <textarea
              id="tk-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                isFr
                  ? "Expliquez votre besoin (ne partagez jamais votre mot de passe de jeu)."
                  : "Describe your issue (never share your game password)."
              }
              className="fs-input min-h-[110px] py-2.5"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="fs-btn-secondary"
            >
              {isFr ? "Annuler" : "Cancel"}
            </button>
            <button type="submit" className="fs-btn-primary">
              <Ticket className="h-4 w-4" />
              {isFr ? "Créer le ticket (démo)" : "Create ticket (demo)"}
            </button>
          </div>
        </form>
      )}

      {/* Tickets List */}
      {tickets.length === 0 ? (
        <div className="fs-card py-16 text-center">
          <Ticket className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
          <p className="text-sm text-muted-foreground">
            {isFr ? "Aucun ticket pour le moment." : "No tickets yet."}
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-3 md:hidden">
            {tickets.map((ticket) => (
              <Link
                key={ticket.id}
                href={`/${locale}/support/tickets/${ticket.id}`}
                className="fs-card block space-y-2 p-4 transition-colors hover:border-blue-400"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-bold text-foreground">
                    {ticket.id}
                  </span>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGE[ticket.status]}`}
                  >
                    {statusLabel(ticket.status)}
                  </span>
                </div>
                <p className="text-sm font-medium text-foreground">
                  {ticket.subject}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>
                    {ticket.orderRef ? `${ticket.orderRef} · ` : ""}
                    {new Date(ticket.createdAt).toLocaleDateString(
                      isFr ? "fr-FR" : "en-US"
                    )}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                </div>
              </Link>
            ))}
          </div>

          <div className="fs-card hidden overflow-hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <th className="px-6 py-3.5">ID</th>
                    <th className="px-6 py-3.5">{isFr ? "Sujet" : "Subject"}</th>
                    <th className="px-6 py-3.5">{isFr ? "Commande" : "Order"}</th>
                    <th className="px-6 py-3.5">{isFr ? "Statut" : "Status"}</th>
                    <th className="px-6 py-3.5 text-right">{isFr ? "Créé le" : "Created"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {tickets.map((ticket) => (
                    <tr key={ticket.id} className="transition-colors hover:bg-muted/40">
                      <td className="px-6 py-4">
                        <Link
                          href={`/${locale}/support/tickets/${ticket.id}`}
                          className="font-mono font-semibold text-blue-600 hover:underline dark:text-sky-400"
                        >
                          {ticket.id}
                        </Link>
                      </td>
                      <td className="px-6 py-4 font-medium text-foreground">
                        <Link
                          href={`/${locale}/support/tickets/${ticket.id}`}
                          className="hover:underline"
                        >
                          {ticket.subject}
                        </Link>
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-muted-foreground">
                        {ticket.orderRef ?? "—"}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGE[ticket.status]}`}
                        >
                          {statusLabel(ticket.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-muted-foreground">
                        {new Date(ticket.createdAt).toLocaleDateString(
                          isFr ? "fr-FR" : "en-US"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
