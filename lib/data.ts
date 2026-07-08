import peopleData from "@/data/people.json";
import emailsData from "@/data/emails.json";
import eventsData from "@/data/events.json";
import giftHistoryData from "@/data/gift-history.json";
import joshProfile from "@/data/josh-profile.json";

// ---------------------------------------------------------------------------
// Demo clock. Everything ("in 12 days", "Good morning" greeting, the date
// under the greeting) is measured from this fixed point so the whole story
// stays coherent no matter what day the demo is shown. All mock dates live in
// July 2026. If you ever need to re-anchor the demo, change this one line.
// ---------------------------------------------------------------------------
export const DEMO_TODAY = new Date("2026-07-06T08:00:00");

// ---------- Types ----------
export type Reaction = "positive" | "neutral";

export interface ImportantDate {
  label: string;
  date: string;
}
export interface GiftHistoryItem {
  date: string;
  item: string;
  occasion: string;
  reaction: Reaction;
}
export interface MemoryItem {
  text: string;
  source: string;
}
export interface Person {
  id: string;
  name: string;
  relationship: string;
  relationshipLabel: string;
  avatarColor: string;
  initials: string;
  importantDates: ImportantDate[];
  preferences: string[];
  giftHistory: GiftHistoryItem[];
  recentContext: MemoryItem[];
}
export interface Email {
  id: string;
  sender: { name: string; email: string };
  senderInitials: string;
  senderColor: string;
  subject: string;
  snippet: string;
  timestamp: string;
  unread: boolean;
  relatedPersonId: string | null;
  body: string;
}
export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  location: string | null;
  type: "school" | "personal" | "family" | "medical" | "work" | "other";
  attendees: string[];
}

// ---------- Accessors ----------
export const people = peopleData as Person[];
export const emails = emailsData as Email[];
export const events = eventsData as CalendarEvent[];
export const giftHistory = giftHistoryData as (GiftHistoryItem & {
  personId: string;
})[];
export const profile = joshProfile;

export function getPerson(id: string): Person | undefined {
  return people.find((p) => p.id === id);
}
export function getEmail(id: string): Email | undefined {
  return emails.find((e) => e.id === id);
}
export function getEvent(id: string): CalendarEvent | undefined {
  return events.find((e) => e.id === id);
}

// Which calendar event each email maps to. Used for the "View in Calendar"
// deep-link after an extract, so it resolves reliably regardless of the id the
// model invents for the extracted event. (Amazon order has no calendar event.)
const EMAIL_EVENT: Record<string, string> = {
  em_fieldtrip: "e_jake_fieldtrip",
  em_wedding: "e_wedding",
  em_mil_bday: "e_linda_bday",
  em_dentist: "e_emma_dentist",
  em_anderson: "e_anderson_meeting",
  em_jake_championship: "e_jake_championship",
};
export function getEmailEventId(emailId: string): string | undefined {
  return EMAIL_EVENT[emailId];
}

// ---------- Date helpers (all relative to DEMO_TODAY) ----------
const MS_PER_DAY = 1000 * 60 * 60 * 24;

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Whole days from DEMO_TODAY to the given date (negative = past). */
export function daysUntil(dateStr: string): number {
  const target = startOfDay(new Date(dateStr));
  const today = startOfDay(DEMO_TODAY);
  return Math.round((target.getTime() - today.getTime()) / MS_PER_DAY);
}

/**
 * For recurring dates (birthdays, anniversaries): if this year's date already
 * passed, roll to next year so countdowns stay positive.
 */
export function nextOccurrence(dateStr: string): Date {
  const d = new Date(dateStr);
  const today = startOfDay(DEMO_TODAY);
  let candidate = new Date(today.getFullYear(), d.getMonth(), d.getDate());
  if (candidate < today) {
    candidate = new Date(today.getFullYear() + 1, d.getMonth(), d.getDate());
  }
  return candidate;
}

export function daysUntilRecurring(dateStr: string): number {
  const target = nextOccurrence(dateStr);
  const today = startOfDay(DEMO_TODAY);
  return Math.round((target.getTime() - today.getTime()) / MS_PER_DAY);
}

/** "in 12 days", "today", "tomorrow", "3 days ago". */
export function relativeDays(days: number): string {
  if (days === 0) return "today";
  if (days === 1) return "tomorrow";
  if (days === -1) return "yesterday";
  if (days > 0) return `in ${days} days`;
  return `${Math.abs(days)} days ago`;
}

export function formatLongDate(d: Date): string {
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function formatShortDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function formatTime(dateStr: string): string {
  const d = new Date(dateStr);
  if (d.getHours() === 0 && d.getMinutes() === 0) return "All day";
  return d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

/** "2h ago", "Yesterday", "Jul 2" for inbox timestamps. */
export function emailTimestamp(dateStr: string): string {
  const days = -daysUntil(dateStr);
  if (days <= 0) {
    const hours = Math.round(
      (DEMO_TODAY.getTime() - new Date(dateStr).getTime()) / (1000 * 60 * 60),
    );
    if (hours < 1) return "Just now";
    return `${hours}h ago`;
  }
  if (days === 1) return "Yesterday";
  return formatShortDate(dateStr);
}

export function greeting(): string {
  const h = DEMO_TODAY.getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}
