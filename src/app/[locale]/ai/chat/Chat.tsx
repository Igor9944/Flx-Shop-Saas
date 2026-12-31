"use client";

import { useState, useCallback, useEffect } from "react";
import { Send, MessageCircle, AlertCircle } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: Date;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const welcome: Message = {
      id: "1",
      role: "assistant",
      content:
        "Bonjour ! Je suis l'assistant FLEX SHOP (mode test). Je peux vous aider avec vos commandes, paiements et livraisons. \n\nHello! I'm the FLEX SHOP assistant (test mode). I can help with your orders, payments and deliveries.",
      createdAt: new Date(),
    };
    setMessages([welcome]);
  }, []);

  const handleSend = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || sending) return;

    const userMessage: Message = {
      id: Math.random().toString(36).slice(2),
      role: "user",
      content: input,
      createdAt: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setSending(true);

    // Test-mode response: clearly identified, never pretends to be a real AI.
    // When a real AI provider key is configured, this calls the AI service layer.
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    const reply: Message = {
      id: Math.random().toString(36).slice(2),
      role: "assistant",
      content:
        "[MODE TEST] Cette réponse est simulée : aucun prestataire d'IA n'est configuré. "
        + "Configurez la clé API d'Anthropic (variable ANTHROPIC_API_KEY) pour activer l'assistant réel.\n\n"
        + "[TEST MODE] This is a simulated response: no AI provider is configured. "
        + "Set ANTHROPIC_API_KEY to enable the real assistant.",
      createdAt: new Date(),
    };
    setMessages((prev) => [...prev, reply]);
  }, [input, sending]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50 dark:bg-slate-800/50">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 dark:text-slate-400">
            <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Aucune conversation pour le moment / No conversation for the moment</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] px-4 py-2 rounded-xl rounded-tr-none ${
                  msg.role === "user"
                    ? "bg-orange-600 text-white"
                    : "bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-border"
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-line">{msg.content}</p>
              </div>
            </div>
          ))
        )}
        {sending && (
          <div className="flex justify-start">
            <div className="px-4 py-2 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-border text-sm animate-pulse">
              Écriture… / Typing…
            </div>
          </div>
        )}
      </div>
      <form onSubmit={handleSend} className="border-t border-border p-4 bg-white dark:bg-slate-800">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={sending}
            placeholder="Écrivez votre message… / Type your message…"
            className="flex-1 px-4 py-2 text-base text-slate-900 dark:text-slate-100 bg-transparent border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none dark:bg-slate-700"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="px-4 py-2 text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center gap-1"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          <AlertCircle className="w-3 h-3 mr-1" />{" "}
          Mode test — réponses simulées / Test mode — simulated responses
        </p>
      </form>
    </div>
  );
}
