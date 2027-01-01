"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { Send, AlertCircle, Sparkles } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function Chat({ locale = "fr" }: { locale?: string }) {
  const isEn = locale === "en";
  const bottomRef = useRef<HTMLDivElement>(null);

  const quickPrompts = isEn
    ? [
        "Where do I find my Free Fire UID?",
        "Which payment methods are planned?",
        "Do you ask for my game password?",
      ]
    : [
        "Où trouver mon UID Free Fire ?",
        "Quels moyens de paiement sont prévus ?",
        "Demandez-vous le mot de passe de mon jeu ?",
      ];

  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: "welcome",
      role: "assistant",
      content: isEn
        ? "Hello! I'm the FLEX SHOP assistant (demo mode). I can guide you on the catalog, Player UIDs, and planned Togo payments."
        : "Bonjour ! Je suis l’assistant FLEX SHOP (mode démo). Je peux vous guider sur le catalogue, la vérification UID et les paiements prévus au Togo.",
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const sendText = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || sending) return;

      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmed,
      };
      setMessages((prev) => [...prev, userMessage]);
      setInput("");
      setSending(true);

      await new Promise((r) => setTimeout(r, 700));
      setSending(false);

      const reply: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: isEn
          ? "[DEMO MODE] Simulated response — no AI provider is configured yet. Real answers will read the active catalog, FAQ and your authenticated order status."
          : "[MODE DÉMO] Réponse simulée — aucun fournisseur IA n’est encore configuré. En production, l’assistant lira le catalogue actif, la FAQ et vos commandes autorisées.",
      };
      setMessages((prev) => [...prev, reply]);
    },
    [isEn, sending]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendText(input);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 space-y-4 overflow-y-auto bg-muted/30 p-4 sm:p-5">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-xs ${
                msg.role === "user"
                  ? "rounded-br-sm bg-blue-600 text-white"
                  : "rounded-bl-sm border border-border bg-card text-foreground"
              }`}
            >
              <p className="whitespace-pre-line">{msg.content}</p>
            </div>
          </div>
        ))}
        {sending && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm border border-border bg-card px-4 py-2.5 text-sm text-muted-foreground animate-pulse">
              {isEn ? "Typing..." : "Rédaction..."}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick Prompts */}
      <div className="flex gap-2 overflow-x-auto border-t border-border bg-card px-4 py-2.5 no-scrollbar">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={sending}
            onClick={() => void sendText(prompt)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-blue-400 hover:text-blue-600 disabled:opacity-50 dark:hover:text-sky-400"
          >
            <Sparkles className="h-3 w-3 text-blue-600 dark:text-sky-400" />
            {prompt}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="border-t border-border bg-card p-3.5 sm:p-4">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={sending}
            placeholder={
              isEn ? "Type your message..." : "Écrivez votre message..."
            }
            className="fs-input flex-1"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            aria-label={isEn ? "Send message" : "Envoyer le message"}
            className="fs-btn-primary shrink-0 px-4"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {isEn
            ? "Demo mode — simulated replies, never shares passwords or modifies orders."
            : "Mode démo — réponses simulées, aucune action financière."}
        </p>
      </form>
    </div>
  );
}
