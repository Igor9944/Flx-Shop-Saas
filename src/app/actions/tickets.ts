"use server";

/**
 * FLEX SHOP — Support ticket server actions
 */
import { createServerClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const createTicketSchema = z.object({
  subject: z.string().min(5, "Le sujet doit contenir au moins 5 caractères."),
  description: z.string().min(10, "La description doit contenir au moins 10 caractères."),
  category: z.enum(["payment", "product", "account", "delivery", "other"]),
  orderId: z.string().uuid().optional(),
});

const replyTicketSchema = z.object({
  ticketId: z.string().uuid(),
  message: z.string().min(1, "Le message ne peut pas être vide."),
  isStaff: z.boolean().default(false),
});

export type CreateTicketInput = z.infer<typeof createTicketSchema>;
export type ReplyTicketInput = z.infer<typeof replyTicketSchema>;

interface ActionResult<T = null> {
  success: boolean;
  error?: string;
  data?: T;
}

export interface TicketData {
  id: string;
  reference: string;
  status: string;
  priority: string;
}

/**
 * Create a new support ticket.
 */
export async function createTicketAction(input: CreateTicketInput): Promise<ActionResult<TicketData>> {
  const validated = createTicketSchema.safeParse(input);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message ?? "Erreur de validation." };
  }

  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: "Non authentifié." };
  }

  const reference = `TKT-${Date.now().toString(36).toUpperCase()}`;

  const { data: ticket, error } = await supabase
    .from("support_tickets")
    .insert({
      reference,
      customer_id: user.id,
      subject: validated.data.subject,
      description: validated.data.description,
      category: validated.data.category,
      order_id: validated.data.orderId ?? null,
      status: "open",
      priority: "medium",
    })
    .select("id, reference, status, priority")
    .single();

  if (error || !ticket) {
    return { success: false, error: error?.message ?? "Erreur lors de la création du ticket." };
  }

  revalidatePath("/support/tickets");
  return { success: true, data: ticket };
}

/**
 * Reply to a support ticket.
 */
export async function replyTicketAction(input: ReplyTicketInput): Promise<ActionResult> {
  const validated = replyTicketSchema.safeParse(input);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message ?? "Erreur de validation." };
  }

  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: "Non authentifié." };
  }

  // Verify ticket ownership or staff access
  const { data: ticket } = await supabase
    .from("support_tickets")
    .select("id, customer_id")
    .eq("id", validated.data.ticketId)
    .single();

  if (!ticket) {
    return { success: false, error: "Ticket introuvable." };
  }

  if (!validated.data.isStaff && ticket.customer_id !== user.id) {
    return { success: false, error: "Accès refusé à ce ticket." };
  }

  const { error } = await supabase
    .from("support_messages")
    .insert({
      ticket_id: validated.data.ticketId,
      sender_id: user.id,
      sender_role: validated.data.isStaff ? "support" : "customer",
      message: validated.data.message,
    });

  if (error) {
    return { success: false, error: error.message };
  }

  // Update ticket timestamp
  await supabase
    .from("support_tickets")
    .update({ updated_at: new Date().toISOString() })
    .eq("id", validated.data.ticketId);

  // Auto-escalate if customer replies to a closed ticket
  if (!validated.data.isStaff) {
    const { data: currentTicket } = await supabase
      .from("support_tickets")
      .select("status")
      .eq("id", validated.data.ticketId)
      .single();

    if (currentTicket?.status === "closed") {
      await supabase
        .from("support_tickets")
        .update({ status: "open" })
        .eq("id", validated.data.ticketId);
    }
  }

  revalidatePath(`/support/tickets/${validated.data.ticketId}`);
  return { success: true };
}

/**
 * Update ticket status (staff only).
 */
export async function updateTicketStatusAction(
  ticketId: string,
  status: string,
  assignedTo?: string | null
): Promise<ActionResult> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Non authentifié." };

  const updates: any = { status, updated_at: new Date().toISOString() };
  if (assignedTo !== undefined) {
    updates.assigned_to = assignedTo;
  }

  const { error } = await supabase
    .from("support_tickets")
    .update(updates)
    .eq("id", ticketId);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/support/tickets");
  revalidatePath("/admin/support");
  return { success: true };
}
