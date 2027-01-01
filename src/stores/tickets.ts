import { create } from "zustand";
import { persist } from "zustand/middleware";

export type TicketStatus = "open" | "in_progress" | "closed";
export type TicketPriority = "low" | "medium" | "high";

export interface TicketMessage {
  id: string;
  sender: "customer" | "agent";
  body: string;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
  orderRef?: string;
  createdAt: string;
  messages: TicketMessage[];
}

const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: "SUP-55",
    subject: "Diamants Free Fire non reçus (exemple)",
    category: "Livraison",
    priority: "high",
    status: "in_progress",
    orderRef: "FLEX-1003",
    createdAt: "2026-12-08T11:20:00Z",
    messages: [
      {
        id: "m1",
        sender: "customer",
        body: "Bonjour, ma commande FLEX-1003 est toujours en attente (message d'exemple).",
        createdAt: "2026-12-08T11:20:00Z",
      },
      {
        id: "m2",
        sender: "agent",
        body: "Bonjour, notre équipe vérifie le statut auprès du prestataire de paiement (réponse de démonstration).",
        createdAt: "2026-12-08T12:05:00Z",
      },
    ],
  },
  {
    id: "SUP-42",
    subject: "Question sur la région Fortnite (exemple)",
    category: "Catalogue",
    priority: "low",
    status: "closed",
    orderRef: "FLEX-1002",
    createdAt: "2026-11-30T15:10:00Z",
    messages: [
      {
        id: "m3",
        sender: "customer",
        body: "La carte V-Bucks est-elle compatible avec mon compte Epic ?",
        createdAt: "2026-11-30T15:10:00Z",
      },
      {
        id: "m4",
        sender: "agent",
        body: "La région exacte sera affichée et validée avant paiement lors de la mise en service.",
        createdAt: "2026-11-30T16:00:00Z",
      },
    ],
  },
];

interface TicketsState {
  tickets: SupportTicket[];
  createTicket: (payload: {
    subject: string;
    category: string;
    priority: TicketPriority;
    orderRef?: string;
    message: string;
  }) => SupportTicket;
  addReply: (ticketId: string, body: string) => void;
  closeTicket: (ticketId: string) => void;
  getTicket: (ticketId: string) => SupportTicket | undefined;
}

export const useTicketsStore = create<TicketsState>()(
  persist(
    (set, get) => ({
      tickets: INITIAL_TICKETS,
      createTicket: ({ subject, category, priority, orderRef, message }) => {
        const now = new Date().toISOString();
        const id = `SUP-${Math.floor(100 + Math.random() * 900)}`;
        const ticket: SupportTicket = {
          id,
          subject,
          category,
          priority,
          status: "open",
          orderRef: orderRef || undefined,
          createdAt: now,
          messages: [
            {
              id: `msg-${Date.now()}`,
              sender: "customer",
              body: message,
              createdAt: now,
            },
          ],
        };
        set((state) => ({ tickets: [ticket, ...state.tickets] }));
        return ticket;
      },
      addReply: (ticketId, body) => {
        const now = new Date().toISOString();
        set((state) => ({
          tickets: state.tickets.map((t) =>
            t.id === ticketId
              ? {
                  ...t,
                  status: t.status === "closed" ? "open" : t.status,
                  messages: [
                    ...t.messages,
                    {
                      id: `msg-${Date.now()}`,
                      sender: "customer",
                      body,
                      createdAt: now,
                    },
                  ],
                }
              : t
          ),
        }));
      },
      closeTicket: (ticketId) => {
        set((state) => ({
          tickets: state.tickets.map((t) =>
            t.id === ticketId ? { ...t, status: "closed" } : t
          ),
        }));
      },
      getTicket: (ticketId) => get().tickets.find((t) => t.id === ticketId),
    }),
    { name: "flex-shop-demo-tickets" }
  )
);
