"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import FAQItem from "./FAQItem";

interface FAQEntry {
  question: string;
  answer: string;
}

export function FAQList({
  items,
  locale,
}: {
  items: FAQEntry[];
  locale: string;
}) {
  const [query, setQuery] = useState("");
  const isEnglish = locale === "en";
  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase(locale);
    if (!normalizedQuery) return items;

    return items.filter(({ question, answer }) =>
      `${question} ${answer}`.toLocaleLowerCase(locale).includes(normalizedQuery)
    );
  }, [items, locale, query]);

  return (
    <>
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label={
            isEnglish ? "Search frequently asked questions" : "Rechercher dans la FAQ"
          }
          placeholder={isEnglish ? "Search the FAQ..." : "Rechercher dans la FAQ..."}
          className="fs-input pl-10 pr-10"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label={isEnglish ? "Clear search" : "Effacer"}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      <div className="mt-6 space-y-3">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <FAQItem key={item.question} question={item.question} answer={item.answer} />
          ))
        ) : (
          <div className="fs-card py-12 text-center text-sm text-muted-foreground">
            {isEnglish ? "No matching questions." : "Aucune question correspondante."}
          </div>
        )}
      </div>
    </>
  );
}
