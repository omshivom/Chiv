"use client";

import { ScreenHeader } from "@/components/ScreenHeader";
import { EmailRow } from "@/components/EmailRow";
import { Badge } from "@/components/ui/badge";
import { useReadEmails } from "@/lib/readState";
import type { Email } from "@/lib/data";

// Client shell for the inbox. The recent/older split and sort happen on the
// server (timestamp-only); this layer overlays client-side read state so an
// opened email drops from bold to normal and the unread count decrements.
export function InboxList({
  recent,
  older,
}: {
  recent: Email[];
  older: Email[];
}) {
  const { isRead } = useReadEmails();
  const effectiveUnread = (e: Email) => e.unread && !isRead(e.id);
  const unreadCount =
    recent.filter(effectiveUnread).length + older.filter(effectiveUnread).length;

  return (
    <div>
      <ScreenHeader
        title="Inbox"
        right={<Badge tone="gold">{unreadCount} unread</Badge>}
      />
      <div className="mt-6">
        {recent.map((email) => (
          <EmailRow key={email.id} email={email} unread={effectiveUnread(email)} />
        ))}

        {older.length > 0 && (
          <>
            <div className="border-b border-border px-5 py-2">
              <span className="text-xs font-medium uppercase tracking-wide text-muted">
                Older
              </span>
            </div>
            {older.map((email) => (
              <EmailRow
                key={email.id}
                email={email}
                unread={effectiveUnread(email)}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
