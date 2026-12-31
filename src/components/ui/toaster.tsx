"use client";

import { Toaster as SonnerToaster } from "sonner";
import { toast } from "./sonner";

export function Toaster({
  position = "bottom-right",
  ...props
}: {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  [key: string]: any;
}) {
  return <SonnerToaster position={position} richColors {...props} />;
}

export function useToast() {
  return {
    toast: (opts: {
      title?: string;
      description?: string;
      action?: React.ReactNode;
    }) => {
      return toast(opts.title ?? "", opts);
    },
  };
}

export type { ToastActionElement } from "./sonner";
