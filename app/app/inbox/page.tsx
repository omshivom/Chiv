import { InboxList } from "@/components/InboxList";
import { daysUntil, emails, type Email } from "@/lib/data";

// Inbox list (PRD 5.3). Mock emails; the field-trip email hosts the reveal.
// Sorted newest-first so work and family mail interleave chronologically — one
// stream, no separate work section (single-graph principle).
//
// The list splits into two groups: recent mail (within the last 14 days of
// DEMO_TODAY) and an "Older" archive below a muted divider. The archive holds
// the read emails that Home insights cite (Sarah's Kindle note, Dad's bourbon
// idea, etc.) so "Why this suggestion?" sources resolve to something findable.
//
// The split and sort are server-side (timestamp-only); InboxList overlays
// client-side read state (opened → normal weight, count decrements).
const RECENT_WINDOW_DAYS = 14;

const byNewest = (a: Email, b: Email) =>
  new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();

export default function InboxPage() {
  const recent = emails
    .filter((e) => daysUntil(e.timestamp) > -RECENT_WINDOW_DAYS)
    .sort(byNewest);
  const older = emails
    .filter((e) => daysUntil(e.timestamp) <= -RECENT_WINDOW_DAYS)
    .sort(byNewest);

  return <InboxList recent={recent} older={older} />;
}
