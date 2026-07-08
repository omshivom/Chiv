"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { emailTimestamp, type Email } from "@/lib/data";

export function EmailRow({ email }: { email: Email }) {
  return (
    <Link
      href={`/app/inbox/${email.id}`}
      className="flex gap-3 border-b border-border px-5 py-4 transition-colors active:bg-black/[0.02]"
    >
      <Avatar initials={email.senderInitials} color={email.senderColor} size={44} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate font-semibold text-navy">
            {email.sender.name}
          </span>
          <span className="shrink-0 text-xs text-muted">
            {emailTimestamp(email.timestamp)}
          </span>
        </div>
        <p className="mt-0.5 truncate text-sm font-medium text-navy">
          {email.subject}
        </p>
        <p className="mt-0.5 truncate text-sm text-muted">{email.snippet}</p>
      </div>
      {email.unread && (
        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
      )}
    </Link>
  );
}
