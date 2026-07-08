"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gift,
  CalendarDays,
  Heart,
  ClipboardList,
  Briefcase,
  ChevronDown,
  Check,
  X,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Suggestion, SuggestionCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

const meta: Record<
  SuggestionCategory,
  { icon: typeof Gift; label: string }
> = {
  gift: { icon: Gift, label: "Gift idea" },
  event: { icon: CalendarDays, label: "Upcoming" },
  relationship: { icon: Heart, label: "Relationship" },
  prep: { icon: ClipboardList, label: "Prep" },
  work: { icon: Briefcase, label: "Work" },
};

const sourceLabel: Record<string, string> = {
  email: "Email",
  preference: "Preference",
  "gift-history": "Gift history",
  event: "Event",
};

export function SuggestionCard({
  suggestion,
  timing,
}: {
  suggestion: Suggestion;
  timing?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [action, setAction] = useState<"none" | "saved" | "dismissed">("none");
  const { icon: Icon, label } = meta[suggestion.category] ?? meta.prep;

  return (
    <Card className="overflow-hidden">
      {/* Top row: icon + category + relative time */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-muted">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold/15 text-gold">
            <Icon size={15} />
          </span>
          <span className="text-xs font-medium uppercase tracking-wide">
            {label}
          </span>
        </div>
        {timing && <span className="text-xs text-muted">{timing}</span>}
      </div>

      {/* Headline + body */}
      <h3 className="mt-3 text-base font-semibold leading-snug text-navy">
        {suggestion.headline}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-navy/70">
        {suggestion.body}
      </p>

      {/* Why this suggestion? */}
      {suggestion.sources?.length > 0 && (
        <div className="mt-3">
          <button
            onClick={() => setExpanded((e) => !e)}
            className="flex items-center gap-1 text-xs font-medium text-gold"
          >
            Why this suggestion?
            <ChevronDown
              size={14}
              className={cn("transition-transform", expanded && "rotate-180")}
            />
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mt-2 space-y-1.5 overflow-hidden"
              >
                {suggestion.sources.map((s, i) => (
                  <li
                    key={i}
                    className="flex gap-2 rounded-lg bg-background px-3 py-2 text-xs text-navy/70"
                  >
                    <span className="shrink-0 font-semibold text-navy">
                      {sourceLabel[s.type] ?? s.type}:
                    </span>
                    {s.detail}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Dismiss / Save (visual only) */}
      <div className="mt-4 flex items-center gap-2 border-t border-border pt-3">
        <button
          onClick={() => setAction("dismissed")}
          className={cn(
            "flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
            action === "dismissed"
              ? "bg-black/[0.05] text-muted"
              : "text-muted hover:bg-black/[0.03]",
          )}
        >
          <X size={14} /> {action === "dismissed" ? "Dismissed" : "Dismiss"}
        </button>
        <button
          onClick={() => setAction("saved")}
          className={cn(
            "flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
            action === "saved"
              ? "bg-success/10 text-success"
              : "text-navy hover:bg-black/[0.03]",
          )}
        >
          <Check size={14} /> {action === "saved" ? "Saved" : "Save"}
        </button>
      </div>
    </Card>
  );
}
