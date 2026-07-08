"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { ContinueAsJosh } from "@/components/auth/ContinueAsJosh";
import { cn } from "@/lib/utils";

const CHIPS = [
  "Family",
  "Kids",
  "Health",
  "Career",
  "Travel",
  "Home",
  "Friends",
  "Finances",
  "Learning",
  "Hobbies",
];

// Signup step 2 — preference picker (PRD 5.0.3). Continue unlocks at 3 chips.
export default function SignupPreferences() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (chip: string) =>
    setSelected((s) =>
      s.includes(chip) ? s.filter((c) => c !== chip) : [...s, chip],
    );

  const ready = selected.length >= 3;

  return (
    <AuthShell
      title="What matters most to you right now?"
      subtitle="Pick 3. Chiv will focus on these first."
      step={2}
    >
      <div className="flex flex-wrap gap-2.5">
        {CHIPS.map((chip) => {
          const on = selected.includes(chip);
          return (
            <button
              key={chip}
              onClick={() => toggle(chip)}
              className={cn(
                "rounded-full border px-4 py-2.5 text-sm font-medium transition-all active:scale-95",
                on
                  ? "border-gold bg-gold/10 text-navy ring-1 ring-gold"
                  : "border-border bg-surface text-muted",
              )}
            >
              {chip}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-muted">
        {selected.length} of 3 selected
      </p>

      <div className="mt-8 space-y-4">
        <Button
          variant="gold"
          size="full"
          disabled={!ready}
          onClick={() => router.push("/signup/people")}
        >
          Continue
        </Button>
        <ContinueAsJosh variant="subtle" />
      </div>
    </AuthShell>
  );
}
