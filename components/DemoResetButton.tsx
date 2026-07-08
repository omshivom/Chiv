"use client";

import { RotateCcw } from "lucide-react";
import { resetDemoState } from "@/lib/readState";
import { useToast } from "@/components/ui/toast";

// Small, unobtrusive presenter control (not a product feature): resets the
// demo's client state back to the seed data so a walkthrough can be re-run —
// e.g. read emails return to unread. Pinned to the top-right safe-area strip,
// above the static screen header but below the chat overlay (z-40) so it hides
// while chatting.
export function DemoResetButton() {
  const { show } = useToast();

  return (
    <button
      type="button"
      onClick={() => {
        resetDemoState();
        show("Demo data reset");
      }}
      aria-label="Reset demo data"
      className="fixed right-3 top-3 z-30 flex items-center gap-1.5 rounded-full border border-border bg-surface/80 px-2.5 py-1.5 text-xs font-medium text-muted shadow-sm backdrop-blur-md transition-colors active:bg-black/[0.04]"
    >
      <RotateCcw size={13} />
      Reset
    </button>
  );
}
