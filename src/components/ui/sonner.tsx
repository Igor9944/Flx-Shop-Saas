"use client";

import { toast as sonnerToast } from "sonner";

export function toast(
  title: string | React.ReactNode,
  opts?: { description?: React.ReactNode; action?: React.ReactNode }
) {
  return sonnerToast(title as string, {
    description: opts?.description,
    action: opts?.action,
  });
}

export type ToastActionElement = React.ReactNode;
