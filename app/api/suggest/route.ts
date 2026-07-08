import { NextResponse } from "next/server";
import { anthropic, MODELS } from "@/lib/anthropic";
import { SUGGEST_SYSTEM } from "@/lib/prompts";
import { people, events, emails } from "@/lib/data";
import { extractJson } from "@/lib/json";
import { FALLBACK_SUGGESTIONS } from "@/lib/fallbacks";
import type { Suggestion } from "@/lib/types";

export const dynamic = "force-dynamic";

// Home feed. Opus reasons across the full relationship graph to produce exactly
// 3 grounded proactive suggestions. If the call fails or no key is set, we serve
// curated fallbacks so the first impression is never broken.
export async function POST() {
  try {
    // Compact input: everything the model needs to be specific and grounded.
    const input = {
      today: "2026-07-06",
      people: people.map((p) => ({
        id: p.id,
        name: p.name,
        relationship: p.relationshipLabel,
        importantDates: p.importantDates,
        preferences: p.preferences,
        giftHistory: p.giftHistory,
        recentContext: p.recentContext,
      })),
      upcomingEvents: events,
      recentEmails: emails.map((e) => ({
        from: e.sender.name,
        subject: e.subject,
        snippet: e.snippet,
        date: e.timestamp,
      })),
    };

    const res = await anthropic.messages.create({
      model: MODELS.SUGGEST,
      max_tokens: 2000,
      system: SUGGEST_SYSTEM,
      messages: [{ role: "user", content: JSON.stringify(input) }],
    });

    const text = res.content.find((b) => b.type === "text");
    if (!text || text.type !== "text") throw new Error("No text block");

    const parsed = extractJson<{ suggestions: Suggestion[] }>(text.text);
    const suggestions = parsed.suggestions?.slice(0, 3);
    if (!suggestions?.length) throw new Error("No suggestions");

    return NextResponse.json({ suggestions });
  } catch (err) {
    console.error("[/api/suggest] falling back:", err);
    return NextResponse.json({ suggestions: FALLBACK_SUGGESTIONS });
  }
}
