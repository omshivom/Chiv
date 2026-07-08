"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { emailTimestamp, type Email } from "@/lib/data";

// `unread` can be overridden by the inbox to reflect client-side read state
// (an opened email drops to read even though the seed JSON still says unread).
export function EmailRow({
  email,
  unread = email.unread,
}: {
  email: Email;
  unread?: boolean;
}) {
  return (
    <Link
      href={`/app/inbox/${email.id}`}
      className="flex gap-3 border-b border-border px-5 py-4 transition-colors active:bg-black/[0.02]"
    >
      <Avatar initials={email.senderInitials} color={email.senderColor} size={44} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span
            className={`truncate text-navy ${
              unread ? "font-semibold" : "font-normal"
            }`}
          >
            {email.sender.name}
          </span>
          <span className="shrink-0 text-xs text-muted">
            {emailTimestamp(email.timestamp)}
          </span>
        </div>
        <p
          className={`mt-0.5 truncate text-sm ${
            unread ? "font-medium text-navy" : "font-normal text-muted"
          }`}
        >
          {email.subject}
        </p>
        <p className="mt-0.5 truncate text-sm text-muted">{email.snippet}</p>
      </div>
      {unread && (
        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
      )}
    </Link>
  );
}
