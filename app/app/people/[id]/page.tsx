"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import {
  ChevronLeft,
  CalendarHeart,
  Gift,
  Plus,
  Sparkles,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { useToast } from "@/components/ui/toast";
import {
  getPerson,
  daysUntilRecurring,
  relativeDays,
  formatShortDate,
  type MemoryItem,
} from "@/lib/data";

export default function PersonDetailPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const person = getPerson(id);
  const toast = useToast();

  const [memories, setMemories] = useState<MemoryItem[]>(
    person?.recentContext ?? [],
  );
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");

  if (!person) {
    return (
      <div className="px-5 pt-14">
        <p className="text-muted">Person not found.</p>
      </div>
    );
  }

  const addMemory = () => {
    if (!draft.trim()) return;
    setMemories((m) => [{ text: draft.trim(), source: "Added just now" }, ...m]);
    setDraft("");
    setOpen(false);
    toast.show("Memory added");
  };

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="px-5 pt-14">
        <button
          onClick={() => router.push("/app/people")}
          className="-ml-2 flex items-center gap-0.5 text-sm font-medium text-muted"
        >
          <ChevronLeft size={20} /> People
        </button>

        <div className="mt-4 flex items-center gap-4">
          <Avatar initials={person.initials} color={person.avatarColor} size={64} />
          <div>
            <h1 className="text-2xl font-bold text-navy">{person.name}</h1>
            <p className="text-muted">{person.relationshipLabel}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-6 px-5">
        {/* Important dates */}
        <Section title="Important dates">
          <div className="space-y-2">
            {person.importantDates.map((d, i) => {
              const days = daysUntilRecurring(d.date);
              return (
                <Card key={i} className="flex items-center gap-3 py-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <CalendarHeart size={18} />
                  </span>
                  <div className="flex-1">
                    <p className="font-medium text-navy">{d.label}</p>
                    <p className="text-sm text-muted">{formatShortDate(d.date)}</p>
                  </div>
                  <Badge tone={days <= 14 ? "gold" : "muted"}>
                    {relativeDays(days)}
                  </Badge>
                </Card>
              );
            })}
          </div>
        </Section>

        {/* Preferences */}
        <Section title="Preferences">
          <div className="flex flex-wrap gap-2">
            {person.preferences.map((p, i) => (
              <span
                key={i}
                className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-navy"
              >
                {p}
              </span>
            ))}
          </div>
        </Section>

        {/* Recent context (memory items) */}
        <Section title="Recent context">
          <div className="space-y-2">
            {memories.map((m, i) => (
              <Card key={i} className="py-3">
                <p className="text-sm leading-relaxed text-navy/90">{m.text}</p>
                <Badge
                  tone={m.source === "Added just now" ? "success" : "muted"}
                  className="mt-2"
                >
                  {m.source === "Added just now" ? (
                    <>
                      <Sparkles size={12} /> {m.source}
                    </>
                  ) : (
                    m.source
                  )}
                </Badge>
              </Card>
            ))}
          </div>
        </Section>

        {/* Gift history */}
        <Section title="Gift history">
          <div className="space-y-2">
            {person.giftHistory.map((g, i) => (
              <Card key={i} className="flex items-center gap-3 py-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy/10 text-navy">
                  <Gift size={18} />
                </span>
                <div className="flex-1">
                  <p className="font-medium text-navy">{g.item}</p>
                  <p className="text-sm text-muted">
                    {g.occasion} · {formatShortDate(g.date)}
                  </p>
                </div>
                <Badge tone={g.reaction === "positive" ? "success" : "muted"}>
                  {g.reaction === "positive" ? "Loved it" : "It was fine"}
                </Badge>
              </Card>
            ))}
          </div>
        </Section>
      </div>

      {/* Sticky Add memory */}
      <div className="fixed bottom-0 left-1/2 z-20 w-full max-w-[430px] -translate-x-1/2 border-t border-border bg-surface/95 px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur-md">
        <Button variant="primary" size="full" onClick={() => setOpen(true)}>
          <Plus size={18} /> Add memory
        </Button>
      </div>

      <Sheet
        open={open}
        onOpenChange={setOpen}
        title={`Remember about ${person.name.split(" ")[0]}`}
      >
        <textarea
          autoFocus
          rows={3}
          placeholder="e.g. Mentioned wanting to visit Japan next spring"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="w-full resize-none rounded-xl border border-border bg-surface px-4 py-3 text-base text-navy placeholder:text-muted focus:border-gold focus:outline-none"
        />
        <Button
          variant="gold"
          size="full"
          className="mt-4"
          onClick={addMemory}
          disabled={!draft.trim()}
        >
          Save to memory
        </Button>
      </Sheet>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
        {title}
      </h2>
      {children}
    </section>
  );
}
