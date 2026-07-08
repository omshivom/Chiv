"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { X, Send } from "lucide-react";
import { ChatBubble } from "@/components/ChatBubble";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string };

const WELCOME =
  "Hi Josh — I'm Chiv. I know your family and your work, and what's coming up. Ask me anything.";

const PROMPTS = [
  "Gift ideas for Sarah?",
  "What do I have on Thursday?",
  "What should I know before my Anderson meeting?",
];

export default function ChatPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const send = async (text: string) => {
    if (!text.trim() || streaming) return;
    const convo: Msg[] = [...messages, { role: "user", content: text }];
    setMessages([...convo, { role: "assistant", content: "" }]);
    setInput("");
    setStreaming(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: convo }),
      });
      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = {
            role: "assistant",
            content: next[next.length - 1].content + chunk,
          };
          return next;
        });
      }
    } catch {
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          role: "assistant",
          content: "Sorry — something went wrong. Try again in a moment.",
        };
        return next;
      });
    } finally {
      setStreaming(false);
    }
  };

  return (
    <div className="fixed inset-0 left-1/2 z-40 mx-auto flex w-full max-w-[430px] -translate-x-1/2 flex-col bg-background">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-border px-5 pb-3 pt-14">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
            C
          </span>
          <h1 className="text-lg font-semibold text-navy">Chiv</h1>
        </div>
        <button
          onClick={() => router.push("/app")}
          className="rounded-full p-1 text-muted hover:bg-black/[0.04]"
          aria-label="Close chat"
        >
          <X size={22} />
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-5 py-4">
        <ChatBubble role="assistant">{WELCOME}</ChatBubble>

        {messages.length === 0 && (
          <div className="space-y-2 pt-2">
            {PROMPTS.map((p) => (
              <button
                key={p}
                onClick={() => send(p)}
                className="block w-full rounded-2xl border border-border bg-surface px-4 py-3 text-left text-sm text-navy transition-transform active:scale-[0.99]"
              >
                {p}
              </button>
            ))}
          </div>
        )}

        {messages.map((m, i) => (
          <ChatBubble key={i} role={m.role}>
            {m.content || (
              <span className="inline-flex gap-1">
                <Dot /> <Dot delay={0.15} /> <Dot delay={0.3} />
              </span>
            )}
          </ChatBubble>
        ))}
      </div>

      {/* Input */}
      <div className="border-t border-border px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Chiv anything…"
            className="flex-1 rounded-full border border-border bg-surface px-4 py-2.5 text-[15px] text-navy placeholder:text-muted focus:border-gold focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || streaming}
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors",
              input.trim() && !streaming
                ? "bg-gold text-navy"
                : "bg-black/[0.05] text-muted",
            )}
            aria-label="Send"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}

function Dot({ delay = 0 }: { delay?: number }) {
  return (
    <span
      className="inline-block h-2 w-2 animate-bounce rounded-full bg-muted"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}
