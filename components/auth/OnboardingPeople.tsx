"use client";

import { useState } from "react";
import { Plus, UserPlus } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type AddedPerson = {
  name: string;
  relationship: string;
  note: string;
};

const RELATIONSHIPS = [
  "spouse",
  "child",
  "parent",
  "sibling",
  "friend",
  "colleague",
];

const COLORS = ["#B4654A", "#2F6F6B", "#7A5C9E", "#C08A2E", "#3B5570", "#8A6D3B"];

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/);
  return (parts[0]?.[0] ?? "?").toUpperCase() + (parts[1]?.[0]?.toUpperCase() ?? "");
}

// Josh's seed graph shown pre-populated on signup step 3 (demo mode). Family and
// work relationships live in ONE list — that single-graph mix is the point, so
// when Shivam walks the onboarding live, Chiv already knows work from day one.
const JOSH_SEED: AddedPerson[] = [
  { name: "Sarah Brevick", relationship: "spouse", note: "Wife" },
  { name: "Jake Brevick", relationship: "child", note: "Son, 11" },
  { name: "Emma Brevick", relationship: "child", note: "Daughter, 8" },
  { name: "Liam Brevick", relationship: "child", note: "Son, 6" },
  { name: "Robert Brevick", relationship: "parent", note: "Dad" },
  { name: "Linda Marsh", relationship: "parent", note: "Mother-in-law" },
  { name: "Mike Torres", relationship: "colleague", note: "VP Sales, reports to me" },
  { name: "David Anderson", relationship: "client", note: "GM, Anderson RV Group" },
];

// Add-people list used on signup step 3. Teaches the memory graph by hand —
// this is the differentiator made tangible during onboarding.
export function OnboardingPeople() {
  const [people, setPeople] = useState<AddedPerson[]>(JOSH_SEED);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<AddedPerson>({
    name: "",
    relationship: "spouse",
    note: "",
  });

  const submit = () => {
    if (!form.name.trim()) return;
    setPeople((p) => [...p, form]);
    setForm({ name: "", relationship: "spouse", note: "" });
    setOpen(false);
  };

  return (
    <div className="space-y-3">
      {people.map((p, i) => (
        <div
          key={i}
          className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-3"
        >
          <Avatar initials={initialsOf(p.name)} color={COLORS[i % COLORS.length]} />
          <div>
            <p className="font-semibold text-navy">{p.name}</p>
            <p className="text-sm capitalize text-muted">{p.relationship}</p>
          </div>
        </div>
      ))}

      <button
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-3 rounded-2xl border border-dashed border-border bg-surface/50 p-3 text-left transition-colors hover:border-gold"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold">
          <Plus size={22} />
        </div>
        <span className="font-medium text-navy">Add person</span>
      </button>

      <Sheet open={open} onOpenChange={setOpen} title="Add someone important">
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy">
              Name
            </label>
            <Input
              autoFocus
              placeholder="e.g. Sarah"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy">
              Relationship
            </label>
            <select
              value={form.relationship}
              onChange={(e) => setForm({ ...form, relationship: e.target.value })}
              className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-base capitalize text-navy focus:border-gold focus:outline-none"
            >
              {RELATIONSHIPS.map((r) => (
                <option key={r} value={r} className="capitalize">
                  {r}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy">
              Anything you want Chiv to remember about them?{" "}
              <span className="text-muted">(optional)</span>
            </label>
            <textarea
              rows={3}
              placeholder="Loves hiking, allergic to peanuts, birthday in July..."
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              className="w-full resize-none rounded-xl border border-border bg-surface px-4 py-3 text-base text-navy placeholder:text-muted focus:border-gold focus:outline-none"
            />
          </div>
          <Button variant="gold" size="full" onClick={submit} disabled={!form.name.trim()}>
            <UserPlus size={18} /> Add to my graph
          </Button>
        </div>
      </Sheet>
    </div>
  );
}
