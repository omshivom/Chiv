"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { RefreshCw, MessageCircle } from "lucide-react";
import { SuggestionCard } from "@/components/SuggestionCard";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DEMO_TODAY,
  greeting,
  formatLongDate,
  getEvent,
  getPerson,
  daysUntil,
  daysUntilRecurring,
  relativeDays,
} from "@/lib/data";
import type { Suggestion } from "@/lib/types";
import { cn } from "@/lib/utils";

// Derive a "in 12 days" style timing string for a card from its linked data.
function timingFor(s: Suggestion): string | undefined {
  if (s.eventId) {
    const ev = getEvent(s.eventId);
    if (ev) return relativeDays(daysUntil(ev.date));
  }
  if (s.personId) {
    const person = getPerson(s.personId);
    const next = person?.importantDates
      ?.map((d) => daysUntilRecurring(d.date))
      .sort((a, b) => a - b)[0];
    if (next != null) return relativeDays(next);
  }
  return undefined;
}

const CACHE_KEY = "chiv:suggestions";

export default function HomePage() {
  const router = useRouter();
  const [suggestions, setSuggestions] = useState<Suggestion[] | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (force = false) => {
    // Cache for the session so revisiting Home doesn't re-fire the Opus call.
    if (!force) {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        setSuggestions(JSON.parse(cached));
        return;
      }
    }
    setRefreshing(true);
    try {
      const res = await fetch("/api/suggest", { method: "POST" });
      const data = await res.json();
      setSuggestions(data.suggestions);
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(data.suggestions));
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div>
      <header className="px-5 pt-14">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-navy">
              {greeting()}, Josh
            </h1>
            <p className="mt-1 text-sm text-muted">{formatLongDate(DEMO_TODAY)}</p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-navy">Today&apos;s insights</h2>
          <button
            onClick={() => load(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-black/[0.04]"
            aria-label="Refresh insights"
          >
            <RefreshCw
              size={18}
              className={cn(refreshing && "animate-spin text-gold")}
            />
          </button>
        </div>
      </header>

      <div className="mt-4 space-y-3 px-5">
        {!suggestions
          ? [0, 1, 2].map((i) => (
              <Card key={i} className="space-y-3">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-7 w-7 rounded-full" />
                  <Skeleton className="h-3 w-20" />
                </div>
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-5/6" />
              </Card>
            ))
          : suggestions.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4, ease: "easeOut" }}
              >
                <SuggestionCard suggestion={s} timing={timingFor(s)} />
              </motion.div>
            ))}
      </div>

      {/* Chat FAB — pinned to the phone column's bottom-right, above the nav */}
      <div className="pointer-events-none fixed bottom-24 left-1/2 z-30 flex w-full max-w-[430px] -translate-x-1/2 justify-end px-5">
        <button
          onClick={() => router.push("/app/chat")}
          className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white shadow-lg transition-transform active:scale-95"
          aria-label="Open chat"
        >
          <MessageCircle size={24} />
        </button>
      </div>
    </div>
  );
}
