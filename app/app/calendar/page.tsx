"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  GraduationCap,
  Users,
  Star,
  Stethoscope,
  Briefcase,
  CalendarDays,
  MapPin,
  Clock,
} from "lucide-react";
import { ScreenHeader } from "@/components/ScreenHeader";
import { Sheet } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import {
  events,
  getEvent,
  daysUntil,
  formatShortDate,
  formatLongDate,
  formatTime,
  type CalendarEvent,
} from "@/lib/data";

const typeIcon: Record<CalendarEvent["type"], typeof Star> = {
  school: GraduationCap,
  family: Users,
  personal: Star,
  medical: Stethoscope,
  work: Briefcase,
  other: CalendarDays,
};

// Demo month is fixed to July 2026 (where all the mock events live).
const YEAR = 2026;
const MONTH = 6; // July (0-indexed)

function CalendarInner() {
  const params = useSearchParams();
  // A day can hold more than one event, so the active selection is the whole
  // day's list — the sheet renders AI Context for each event on that day.
  const [active, setActive] = useState<CalendarEvent[] | null>(null);

  // Auto-open a specific event when deep-linked from the extract reveal.
  useEffect(() => {
    const highlight = params.get("highlight");
    if (highlight) {
      const ev = getEvent(highlight);
      if (ev) setActive([ev]);
    }
  }, [params]);

  const daysWithEvents = useMemo(() => {
    const map = new Map<number, CalendarEvent[]>();
    for (const ev of events) {
      const d = new Date(ev.date);
      if (d.getFullYear() === YEAR && d.getMonth() === MONTH) {
        const day = d.getDate();
        map.set(day, [...(map.get(day) ?? []), ev]);
      }
    }
    // Order each day's events chronologically by time.
    map.forEach((list, day) => {
      map.set(
        day,
        [...list].sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        ),
      );
    });
    return map;
  }, []);

  const firstWeekday = new Date(YEAR, MONTH, 1).getDay();
  const daysInMonth = new Date(YEAR, MONTH + 1, 0).getDate();
  const todayDate = 6; // DEMO_TODAY is July 6

  const upcoming = [...events]
    .filter((e) => daysUntil(e.date) >= 0)
    .sort((a, b) => daysUntil(a.date) - daysUntil(b.date))
    .slice(0, 4);

  return (
    <div>
      <ScreenHeader title="Calendar" />

      {/* Month header (nav is visual only) */}
      <div className="mt-6 flex items-center justify-between px-5">
        <button className="text-muted" aria-label="Previous month">
          <ChevronLeft size={22} />
        </button>
        <h2 className="text-lg font-semibold text-navy">July 2026</h2>
        <button className="text-muted" aria-label="Next month">
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Month grid */}
      <div className="mt-4 px-5">
        <div className="grid grid-cols-7 text-center text-xs font-medium text-muted">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <div key={i} className="py-1">
              {d}
            </div>
          ))}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-y-1">
          {Array.from({ length: firstWeekday }).map((_, i) => (
            <div key={`blank-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dayEvents = daysWithEvents.get(day);
            const isToday = day === todayDate;
            return (
              <button
                key={day}
                onClick={() => dayEvents && setActive(dayEvents)}
                className="flex flex-col items-center py-1"
                disabled={!dayEvents}
              >
                <span
                  className={
                    "flex h-9 w-9 items-center justify-center rounded-full text-sm " +
                    (isToday
                      ? "bg-navy font-semibold text-white"
                      : dayEvents
                        ? "font-medium text-navy"
                        : "text-navy/50")
                  }
                >
                  {day}
                </span>
                <span className="mt-0.5 h-1.5">
                  {dayEvents && (
                    <span className="block h-1.5 w-1.5 rounded-full bg-gold" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Upcoming list */}
      <div className="mt-6 px-5">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
          Upcoming
        </h2>
        <div className="space-y-2">
          {upcoming.map((ev) => {
            const Icon = typeIcon[ev.type];
            return (
              <button
                key={ev.id}
                onClick={() => setActive([ev])}
                className="flex w-full items-center gap-3 rounded-2xl border border-border bg-surface p-3 text-left transition-transform active:scale-[0.99]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Icon size={18} />
                </span>
                <div className="flex-1">
                  <p className="font-medium text-navy">{ev.title}</p>
                  <p className="text-sm text-muted">
                    {formatShortDate(ev.date)} · {formatTime(ev.date)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <EventSheet events={active} onClose={() => setActive(null)} />
    </div>
  );
}

// Bottom sheet listing every event on the selected day, each with its own AI
// Context generated on open (via /api/annotate).
function EventSheet({
  events: dayEvents,
  onClose,
}: {
  events: CalendarEvent[] | null;
  onClose: () => void;
}) {
  const isMultiple = !!dayEvents && dayEvents.length > 1;
  // Single event keeps its own title; a multi-event day is titled by the date.
  const title = dayEvents
    ? isMultiple
      ? formatLongDate(new Date(dayEvents[0].date))
      : dayEvents[0].title
    : undefined;

  return (
    <Sheet open={!!dayEvents} onOpenChange={(o) => !o && onClose()} title={title}>
      {dayEvents && (
        <div className="space-y-5">
          {dayEvents.map((event) => (
            <EventDetail key={event.id} event={event} showTitle={isMultiple} />
          ))}
        </div>
      )}
    </Sheet>
  );
}

// A single event's details + AI Context. Each instance fetches its own note so
// multiple events on one day load independently.
function EventDetail({
  event,
  showTitle,
}: {
  event: CalendarEvent;
  showTitle: boolean;
}) {
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    setNote(null);
    let cancelled = false;
    fetch("/api/annotate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventId: event.id }),
    })
      .then((r) => r.json())
      .then((d) => !cancelled && setNote(d.note))
      .catch(() => !cancelled && setNote(""));
    return () => {
      cancelled = true;
    };
  }, [event.id]);

  return (
    <div className="space-y-3">
      {showTitle && (
        <h3 className="text-base font-semibold text-navy">{event.title}</h3>
      )}
      <div className="space-y-1.5 text-sm text-muted">
        <p className="flex items-center gap-2">
          <Clock size={15} /> {formatShortDate(event.date)} ·{" "}
          {formatTime(event.date)}
        </p>
        {event.location && (
          <p className="flex items-center gap-2">
            <MapPin size={15} /> {event.location}
          </p>
        )}
      </div>

      <div className="rounded-2xl bg-background p-4">
        <div className="mb-2 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/15 text-gold">
            <Sparkles size={13} />
          </span>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-navy">
            AI Context
          </h3>
        </div>
        {note === null ? (
          <div className="space-y-2">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-11/12" />
            <Skeleton className="h-3 w-3/4" />
          </div>
        ) : (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-sm leading-relaxed text-navy/90"
          >
            {note}
          </motion.p>
        )}
      </div>
    </div>
  );
}

export default function CalendarPage() {
  return (
    <Suspense>
      <CalendarInner />
    </Suspense>
  );
}
