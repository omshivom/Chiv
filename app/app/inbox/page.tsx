import { ScreenHeader } from "@/components/ScreenHeader";
import { EmailRow } from "@/components/EmailRow";
import { Badge } from "@/components/ui/badge";
import { emails } from "@/lib/data";

// Inbox list (PRD 5.3). Mock emails; the field-trip email hosts the reveal.
// Sorted newest-first so work and family mail interleave chronologically — one
// stream, no separate work section (single-graph principle).
export default function InboxPage() {
  const unread = emails.filter((e) => e.unread).length;
  const sorted = [...emails].sort(
    (a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );

  return (
    <div>
      <ScreenHeader
        title="Inbox"
        right={<Badge tone="gold">{unread} unread</Badge>}
      />
      <div className="mt-6">
        {sorted.map((email) => (
          <EmailRow key={email.id} email={email} />
        ))}
      </div>
    </div>
  );
}
