import { Search } from "lucide-react";
import { ScreenHeader } from "@/components/ScreenHeader";
import { PersonCard } from "@/components/PersonCard";
import { people, type Person } from "@/lib/data";

// Order relationships so family clusters first, then office — all in ONE grid,
// no headers or sections (single-graph principle). Anything unmapped sorts last.
const RELATIONSHIP_RANK: Record<string, number> = {
  spouse: 0,
  child: 1,
  parent: 2,
  sibling: 3,
  friend: 4,
  colleague: 5,
  client: 6,
};
function rank(p: Person): number {
  return RELATIONSHIP_RANK[p.relationship] ?? 99;
}
// Stable sort (V8) keeps the authored order within each relationship group.
const sortedPeople = [...people].sort((a, b) => rank(a) - rank(b));

// People grid (PRD 5.2) — the persistent memory layer, the differentiator.
export default function PeoplePage() {
  return (
    <div>
      <ScreenHeader title="People" subtitle={`${people.length} relationships`} />

      <div className="mt-4 px-5">
        {/* Search bar — visual only */}
        <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-muted">
          <Search size={18} />
          <span className="text-sm">Search people</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 px-5">
        {sortedPeople.map((person) => (
          <PersonCard key={person.id} person={person} />
        ))}
      </div>
    </div>
  );
}
