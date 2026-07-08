"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import {
  daysUntilRecurring,
  relativeDays,
  type Person,
} from "@/lib/data";

export function PersonCard({ person }: { person: Person }) {
  // Show the soonest upcoming date as a subtle hint on the card.
  const soonest = person.importantDates
    .map((d) => ({ label: d.label, days: daysUntilRecurring(d.date) }))
    .sort((a, b) => a.days - b.days)[0];

  return (
    <Link href={`/app/people/${person.id}`}>
      <Card className="flex flex-col items-center gap-2 py-5 text-center transition-transform active:scale-[0.98]">
        <Avatar initials={person.initials} color={person.avatarColor} size={56} />
        <div>
          <p className="font-semibold text-navy">{person.name.split(" ")[0]}</p>
          <p className="text-xs text-muted">{person.relationshipLabel}</p>
        </div>
        {soonest && soonest.days <= 30 && (
          <span className="text-[11px] font-medium text-gold">
            {soonest.label} {relativeDays(soonest.days)}
          </span>
        )}
      </Card>
    </Link>
  );
}
