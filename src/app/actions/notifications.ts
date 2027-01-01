"use server";

/**
 * FLEX SHOP — Notification server actions
 */
import { createServerClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const sendNotificationSchema = z.object({
  userId: z.string().uuid(),
  type: z.enum(["order", "payment", "fulfillment", "support", "system", "promotion"]),
  title: z.string().min(1),
  message: z.string().min(1),
  link: z.string().optional(),
});

export type SendNotificationInput = z.infer<typeof sendNotificationSchema>;

interface ActionResult<T = null> {
  success: boolean;
  error?: string;
  data?: T;
}

/**
 * Create a notification for a user (server-side, e.g. after payment or fulfillment).
 */
export async function sendNotificationAction(input: SendNotificationInput): Promise<ActionResult> {
  const validated = sendNotificationSchema.safeParse(input);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message };
  }

  const service = createServiceClient();

  const { error } = await service
    .from("notifications")
    .insert({
      user_id: validated.data.userId,
      type: validated.data.type,
      title: validated.data.title,
      message: validated.data.message,
      link: validated.data.link ?? null,
      is_read: false,
    });

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true };
}

/**
 * Mark a notification as read.
 */
export async function markNotificationReadAction(notificationId: string): Promise<ActionResult> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Non authentifié." };

  const { error } = await supabase
    .from("notifications")
    .update({ is_read: true, read_at: new Date().toISOString() })
    .eq("id", notificationId)
    .eq("user_id", user.id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/notifications");
  return { success: true };
}

/**
 * Mark all notifications as read.
 */
export async function markAllNotificationsReadAction(): Promise<ActionResult> {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Non authentifié." };

  const { error } = await supabase
    .from("notifications")
    .update({ is_read: true, read_at: new Date().toISOString() })
    .eq("user_id", user.id)
    .eq("is_read", false);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/notifications");
  return { success: true };
}
