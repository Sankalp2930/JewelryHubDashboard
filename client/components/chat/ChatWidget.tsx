import { useEffect, useRef, useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage, ChatRequest, ChatResponse } from "@shared/api";

const GREETING: ChatMessage = {
  role: "assistant",
  content:
    "Hey — ask me about the problem this solves, how it was designed, or what's under the hood.",
};

// v2: bumped so dismissals saved before "closing the chat brings the bubble
// back" was added (when opening the chat used to dismiss it for good too)
// don't keep hiding it now.
const INVITE_DISMISSED_KEY = "chat-invite-dismissed-v2";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [inviteReady, setInviteReady] = useState(false);
  const [inviteDismissed, setInviteDismissed] = useState(
    () => typeof window !== "undefined" && !!localStorage.getItem(INVITE_DISMISSED_KEY),
  );
  const [pulsing, setPulsing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Stays floating whenever the chat is closed — closing the panel brings it
  // back. Only the bubble's own dismiss button retires it for good.
  const showInvite = inviteReady && !inviteDismissed && !open;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, open]);

  useEffect(() => {
    const timer = setTimeout(() => setInviteReady(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Give the bubble a brief attention pulse every 15s while it's sitting
  // there unread, so it doesn't go unnoticed.
  useEffect(() => {
    if (!showInvite) return;
    const interval = setInterval(() => {
      setPulsing(true);
      setTimeout(() => setPulsing(false), 600);
    }, 15000);
    return () => clearInterval(interval);
  }, [showInvite]);

  function dismissInvite() {
    setInviteDismissed(true);
    localStorage.setItem(INVITE_DISMISSED_KEY, "1");
  }

  async function send() {
    const text = input.trim();
    if (!text || sending) return;

    const next = [...messages, { role: "user", content: text } as ChatMessage];
    setMessages(next);
    setInput("");
    setSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next } satisfies ChatRequest),
      });
      const data: ChatResponse = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Lost the connection. Check your network and try again.",
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="flex h-[480px] w-[340px] flex-col overflow-hidden rounded-2xl border border-gem-border bg-white shadow-[0_12px_40px_rgba(23,23,26,0.16)]">
          <div className="flex items-center justify-between gap-2 border-b border-gem-border bg-gem-sidebar px-4 py-3">
            <div className="flex items-center gap-2.5 text-white">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gem-accent/20 text-gem-accent">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold">Project Guide</div>
                <div className="text-[11px] text-gem-sidebartext">
                  I know this project inside out
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-gem-sidebartext transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto bg-gem-bg p-3.5"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "max-w-[85%] rounded-xl px-3 py-2 text-sm leading-relaxed",
                  m.role === "user"
                    ? "ml-auto bg-gem-sidebar text-white"
                    : "bg-white text-gem-ink shadow-[0_1px_2px_rgba(23,23,26,0.05)]",
                )}
              >
                {m.content}
              </div>
            ))}
            {sending && (
              <div className="w-fit rounded-xl bg-white px-3 py-2 text-sm text-gem-subtle shadow-[0_1px_2px_rgba(23,23,26,0.05)]">
                Thinking…
              </div>
            )}
          </div>

          <div className="flex items-end gap-2 border-t border-gem-border bg-white p-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              rows={1}
              placeholder="Ask about this project…"
              className="max-h-24 flex-1 resize-none rounded-lg border border-gem-border bg-white px-3 py-2 text-sm text-gem-ink outline-none placeholder:text-gem-subtle focus:border-gem-accent"
            />
            <button
              type="button"
              onClick={send}
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gem-accent text-gem-sidebar transition-opacity disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {showInvite && (
        <div
          className={cn(
            "relative max-w-[220px] rounded-xl border border-gem-border bg-white py-2.5 pl-3.5 pr-7 text-sm leading-snug text-gem-ink shadow-[0_8px_24px_rgba(23,23,26,0.14)]",
            pulsing
              ? "animate-attention-pulse"
              : "animate-in fade-in slide-in-from-bottom-2 duration-300",
          )}
        >
          <button
            type="button"
            onClick={dismissInvite}
            aria-label="Dismiss"
            className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full text-gem-subtle transition-colors hover:bg-gem-bg hover:text-gem-ink"
          >
            <X className="h-3 w-3" />
          </button>
          <span className="font-semibold text-gem-ink">
            Curious what this project is about?
          </span>{" "}
          <span className="text-gem-accent">Ask me anything →</span>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close project assistant" : "Open project assistant"}
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gem-sidebar text-gem-accent shadow-[0_8px_24px_rgba(23,23,26,0.25)] transition-transform hover:scale-105"
      >
        {open ? <X className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
        {showInvite && (
          <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gem-accent opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-gem-sidebar bg-gem-accent" />
          </span>
        )}
      </button>
    </div>
  );
}
