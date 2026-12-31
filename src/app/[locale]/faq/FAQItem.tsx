"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
}

export default function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-border shadow-sm overflow-hidden">
      <div
        className="flex items-center justify-between px-6 py-4 cursor-pointer group"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="text-lg font-medium text-slate-900 dark:text-slate-100">
          {question}
        </span>
        {open ? (
          <ChevronUp className="w-5 h-5 text-slate-400 transition-colors" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-400 group-hover:text-orange-500 transition-colors" />
        )}
      </div>
      {open && (
        <div className="px-6 pb-4 border-t border-border">
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}
