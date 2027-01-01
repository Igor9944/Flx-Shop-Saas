"use client";

import { useState } from "react";
import { Bell, CheckCircle2, Clock, CreditCard } from "lucide-react";

interface NotificationEntry {
  id: string;
  title: string;
  body: string;
  date: string;
  read: boolean;
  type: "delivery" | "payment" | "support";
}

export function NotificationsList({
  initialItems,
  locale,
  markAllLabel,
  emptyLabel,
}: {
  initialItems: NotificationEntry[];
  locale: string;
  markAllLabel: string;
  emptyLabel: string;
}) {
  const [items, setItems] = useState(initialItems);
  const isFr = locale === "fr";
  const unreadCount = items.filter((item) => !item.read).length;

  const markAllRead = () => {
    setItems((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const toggleRead = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          {unreadCount > 0
            ? isFr
              ? `${unreadCount} non lue(s)`
              : `${unreadCount} unread`
            : isFr
              ? "Tout est lu"
              : "All caught up"}
        </span>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllRead}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-50 dark:text-sky-400 dark:hover:bg-blue-500/10"
          >
            <CheckCircle2 className="h-4 w-4" />
            {markAllLabel}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="fs-card py-20 text-center">
          <Bell className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
          <p className="text-sm text-muted-foreground">{emptyLabel}</p>
        </div>
      ) : (
        <div className="fs-card divide-y divide-border overflow-hidden">
          {items.map((ntf) => (
            <button
              key={ntf.id}
              type="button"
              onClick={() => toggleRead(ntf.id)}
              className={`flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-muted/50 ${
                !ntf.read ? "bg-blue-50/50 dark:bg-blue-500/5" : ""
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <span
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    ntf.type === "delivery"
                      ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
                      : ntf.type === "payment"
                        ? "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400"
                        : "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400"
                  }`}
                >
                  {ntf.type === "delivery" ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : ntf.type === "payment" ? (
                    <CreditCard className="h-4 w-4" />
                  ) : (
                    <Clock className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {ntf.title}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {ntf.body}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1.5 text-xs">
                <span className="text-muted-foreground">{ntf.date}</span>
                {!ntf.read && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                    {isFr ? "Nouveau" : "New"}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
