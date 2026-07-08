"use client";

import { useParams, useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { ExtractReveal } from "@/components/ExtractReveal";
import { getEmail, emailTimestamp } from "@/lib/data";

// Email detail (PRD 5.3). Sender + subject, then the extract-reveal flow.
export default function EmailDetailPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const email = getEmail(id);

  if (!email) {
    return (
      <div className="px-5 pt-14">
        <p className="text-muted">Email not found.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="px-5 pt-14">
        <button
          onClick={() => router.push("/app/inbox")}
          className="-ml-2 flex items-center gap-0.5 text-sm font-medium text-muted"
        >
          <ChevronLeft size={20} /> Inbox
        </button>

        <h1 className="mt-4 text-xl font-semibold leading-snug text-navy">
          {email.subject}
        </h1>

        <div className="mt-4 flex items-center gap-3 border-b border-border pb-4">
          <Avatar initials={email.senderInitials} color={email.senderColor} />
          <div className="min-w-0">
            <p className="font-medium text-navy">{email.sender.name}</p>
            <p className="truncate text-sm text-muted">{email.sender.email}</p>
          </div>
          <span className="ml-auto shrink-0 text-xs text-muted">
            {emailTimestamp(email.timestamp)}
          </span>
        </div>
      </div>

      <ExtractReveal email={email} />
    </div>
  );
}
