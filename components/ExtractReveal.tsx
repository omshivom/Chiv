"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  CalendarPlus,
  Heart,
  Backpack,
  Gift,
  ClipboardCheck,
  MailCheck,
  Loader2,
  ArrowRight,
  Check,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  getPerson,
  getEmailEventId,
  formatShortDate,
  formatTime,
  type Email,
} from "@/lib/data";
import type { ExtractResult, ExtractedAction } from "@/lib/types";

type Phase = "idle" | "reading" | "revealed";

const actionIcon: Record<ExtractedAction["type"], typeof Backpack> = {
  packing: Backpack,
  gift: Gift,
  rsvp: MailCheck,
  prep: ClipboardCheck,
};

// The full email-detail interaction + the extract reveal choreography (PRD 6.3).
export function ExtractReveal({ email }: { email: Email }) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<ExtractResult | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const runExtract = async () => {
    setPhase("reading");
    const started = Date.now();
    let data: ExtractResult;
    try {
      const res = await fetch("/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailId: email.id }),
      });
      data = await res.json();
    } catch {
      data = { events: [], insights: [], actions: [] };
    }
    // Hold the "reading" beat long enough to feel deliberate (~1.4s min).
    const wait = Math.max(0, 1400 - (Date.now() - started));
    setTimeout(() => {
      setResult(data);
      setPhase("revealed");
      setTimeout(
        () => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
        100,
      );
    }, wait);
  };

  const done = () => {
    sessionStorage.setItem(`chiv:processed:${email.id}`, "1");
    router.push("/app/inbox");
  };

  const viewInCalendar = () => {
    // Resolve to our real calendar event by the email, not the model's invented id.
    const eventId = getEmailEventId(email.id);
    router.push(eventId ? `/app/calendar?highlight=${eventId}` : "/app/calendar");
  };

  const reading = phase === "reading";
  const revealed = phase === "revealed";

  return (
    <div className="px-5 pb-28">
      {/* Email body — dims and shimmers while the AI "reads" it */}
      <div className="relative mt-4">
        <motion.div
          animate={{ opacity: reading ? 0.55 : revealed ? 0.7 : 1 }}
          transition={{ duration: 0.3 }}
          className="whitespace-pre-wrap text-[15px] leading-relaxed text-navy/90"
        >
          {email.body}
        </motion.div>

        {/* Beat 2: soft shimmer sweep across the body */}
        <AnimatePresence>
          {reading && (
            <motion.div
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="absolute inset-y-0 w-1/2"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(212,165,116,0.25), transparent)",
                }}
                initial={{ x: "-100%" }}
                animate={{ x: "250%" }}
                transition={{ repeat: Infinity, duration: 1.3, ease: "easeInOut" }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Beat 3-4: extracted panel slides up with staggered items */}
      <AnimatePresence>
        {revealed && result && (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mt-6 rounded-2xl border border-border bg-background p-4"
          >
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-success/15 text-success">
                <Sparkles size={15} />
              </span>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-navy">
                Extracted from this email
              </h3>
            </div>

            <motion.div
              className="space-y-3"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
              }}
            >
              {/* 1. Calendar events */}
              {result.events.map((ev, i) => (
                <RevealItem key={`ev-${i}`}>
                  <div className="flex gap-3">
                    <ItemIcon icon={CalendarPlus} tone="gold" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium uppercase tracking-wide text-muted">
                        Calendar event
                      </p>
                      <p className="mt-0.5 font-semibold text-navy">{ev.title}</p>
                      <p className="mt-0.5 text-sm text-muted">
                        {formatShortDate(ev.date)} · {formatTime(ev.date)}
                        {ev.location ? ` · ${ev.location}` : ""}
                      </p>
                      {ev.attendees.length > 0 && (
                        <p className="mt-1 text-sm text-navy/70">
                          For{" "}
                          {ev.attendees
                            .map((id) => getPerson(id)?.name.split(" ")[0] ?? id)
                            .join(", ")}
                        </p>
                      )}
                    </div>
                  </div>
                </RevealItem>
              ))}

              {/* 2. Relationship insights */}
              {result.insights.map((ins, i) => {
                const person = getPerson(ins.personId);
                return (
                  <RevealItem key={`in-${i}`}>
                    <div className="flex gap-3">
                      {person ? (
                        <Avatar
                          initials={person.initials}
                          color={person.avatarColor}
                          size={38}
                        />
                      ) : (
                        <ItemIcon icon={Heart} tone="navy" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium uppercase tracking-wide text-muted">
                          Remembered about {person?.name.split(" ")[0] ?? "someone"}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-navy/90">
                          {ins.insight}
                        </p>
                        <Badge tone="muted" className="mt-1.5">
                          {ins.source}
                        </Badge>
                      </div>
                    </div>
                  </RevealItem>
                );
              })}

              {/* 3. Suggested actions */}
              {result.actions.map((act, i) => {
                const Icon = actionIcon[act.type] ?? ClipboardCheck;
                return (
                  <RevealItem key={`ac-${i}`}>
                    <div className="flex gap-3">
                      <ItemIcon icon={Icon} tone="navy" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium uppercase tracking-wide text-muted">
                          Suggested action
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-navy/90">
                          {act.description}
                        </p>
                      </div>
                    </div>
                  </RevealItem>
                );
              })}

              {result.events.length === 0 &&
                result.insights.length === 0 &&
                result.actions.length === 0 && (
                  <p className="text-sm text-muted">
                    Nothing to extract from this email.
                  </p>
                )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky bottom bar */}
      <div className="fixed bottom-0 left-1/2 z-20 w-full max-w-[430px] -translate-x-1/2 border-t border-border bg-surface/95 px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur-md">
        {!revealed ? (
          <button
            onClick={runExtract}
            disabled={reading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold py-3.5 text-sm font-semibold text-navy transition-all active:scale-[0.98] disabled:opacity-90"
          >
            {reading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Reading email…
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Extract events &amp; context
              </>
            )}
          </button>
        ) : (
          <motion.div
            className="flex gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <button
              onClick={viewInCalendar}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-navy py-3.5 text-sm font-semibold text-white active:scale-[0.98]"
            >
              View in Calendar <ArrowRight size={16} />
            </button>
            <button
              onClick={done}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-black/[0.05] px-5 py-3.5 text-sm font-semibold text-navy active:scale-[0.98]"
            >
              <Check size={16} /> Done
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function RevealItem({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="rounded-xl border border-border bg-surface p-3"
    >
      {children}
    </motion.div>
  );
}

function ItemIcon({
  icon: Icon,
  tone,
}: {
  icon: typeof Backpack;
  tone: "gold" | "navy";
}) {
  return (
    <span
      className={
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full " +
        (tone === "gold" ? "bg-gold/15 text-gold" : "bg-navy/10 text-navy")
      }
    >
      <Icon size={18} />
    </span>
  );
}
