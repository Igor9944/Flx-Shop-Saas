"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItemProps {
  question: string;
  answer: string;
}

export default function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn(
        "fs-card overflow-hidden transition-colors",
        open && "border-blue-300 dark:border-blue-500/40"
      )}
    >
      <button
        type="button"
        className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="text-base font-semibold text-foreground">
          {question}
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:text-blue-600 dark:group-hover:text-sky-400",
            open && "rotate-180 text-blue-600 dark:text-sky-400"
          )}
        />
      </button>
      {open && (
        <div className="border-t border-border bg-muted/30 px-5 py-4">
          <p className="text-sm leading-relaxed text-muted-foreground">{answer}</p>
        </div>
      )}
    </div>
  );
}
