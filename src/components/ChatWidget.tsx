"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
}

const DEFAULT_WELCOME =
  "Hi! Share your freezer drawer or shelf dimensions (width, depth, height in inches or cm) and your family size, and I will calculate exactly how many meal portions fit and which stackable containers, silicone trays, or flat bags work best.";

const QUICK_PROMPTS = [
  "How many 24-oz containers fit in a French-door bottom freezer drawer?",
  "Silicone 1-cup soup cubes vs. stackable glass containers for a family of 4",
  "Best cold-resistant freezer labels that do not peel at 0°F",
];

function getOrCreateVisitorId(): string {
  if (typeof window === "undefined") return "anon";
  const key = "fbp_visitor_id";
  let id = localStorage.getItem(key);
  if (!id) {
    id = "v_" + Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
    localStorage.setItem(key, id);
  }
  return id;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: DEFAULT_WELCOME,
      suggestedOptions: QUICK_PROMPTS,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((data) => {
        if (!active || !data?.config) return;
        if (data.config.is_enabled === false) setEnabled(false);
        if (data.config.welcome_message) {
          setMessages((prev) =>
            prev.length === 1 && prev[0].id === "welcome"
              ? [{ ...prev[0], content: data.config.welcome_message }]
              : prev
          );
        }
      })
      .catch(() => {
        // Keep default welcome message if offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handler = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, handler);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handler);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  if (!enabled) return null;

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: "u_" + Date.now(),
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: getOrCreateVisitorId(),
          session_id: sessionId,
          page_url: window.location.href,
          message: trimmed,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      const reply =
        data?.reply ||
        "I couldn't reach the freezer planner right now. Try using the interactive Freezer Batch Calculator on this page!";
      setMessages((prev) => [
        ...prev,
        {
          id: "a_" + Date.now(),
          role: "assistant",
          content: reply,
          suggestedOptions: Array.isArray(data?.suggested_options)
            ? data.suggested_options
            : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: "err_" + Date.now(),
          role: "assistant",
          content:
            "Connection interrupted. Please try sending your freezer dimensions again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
      {open && (
        <div
          className="mb-3 flex h-[500px] w-[355px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          role="dialog"
          aria-label="FreezerBatchPlanner AI Assistant"
        >
          <div className="flex items-center justify-between bg-slate-900 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-sm">
                🧊
              </span>
              <div>
                <p className="text-sm font-bold leading-tight">Freezer Batch AI</p>
                <p className="text-[11px] text-teal-300">Drawer &amp; Portion Specialist</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-xs ${
                    m.role === "user"
                      ? "bg-teal-700 text-white"
                      : "border border-slate-200 bg-white text-slate-800"
                  }`}
                >
                  {m.content}
                </div>
                {m.role === "assistant" && m.suggestedOptions && m.suggestedOptions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestedOptions.slice(0, 3).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => void sendMessage(opt)}
                        className="rounded-full border border-teal-200 bg-teal-50/80 px-2.5 py-1 text-left text-[11px] font-medium text-teal-900 transition hover:bg-teal-100 cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="inline-block rounded-2xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500">
                Calculating freezer fit...
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-slate-200 bg-white p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. 24×14×7 in drawer, family of 4..."
              className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-teal-600 focus:outline-none"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-teal-800 disabled:opacity-50 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl ring-2 ring-teal-500/40 transition hover:scale-105 hover:bg-teal-700 cursor-pointer"
        aria-label="Open Freezer Batch AI Chat"
      >
        <span>🧊</span>
        <span>{open ? "Close AI" : "Ask Freezer AI"}</span>
      </button>
    </div>
  );
}
