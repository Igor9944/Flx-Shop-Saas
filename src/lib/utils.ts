import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAmount(amount: number | bigint, decimals = 0): string {
  return Number(amount).toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function generateIdempotencyKey(scope: string): string {
  return `${scope}:${crypto.randomUUID()}`;
}

export function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return email;
  return local.charAt(0) + "*".repeat(Math.max(1, local.length - 2)) + local.slice(-1) + "@" + domain;
}

export function maskUid(uid: string): string {
  if (uid.length <= 4) return "*".repeat(uid.length);
  return "*".repeat(uid.length - 4) + uid.slice(-4);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
