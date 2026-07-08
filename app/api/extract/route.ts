import { NextResponse } from "next/server";
import { anthropic, MODELS } from "@/lib/anthropic";
import { EXTRACT_SYSTEM } from "@/lib/prompts";
import { getEmail, people } from "@/lib/data";
import { extractJson } from "@/lib/json";
import { EXTRACT_FALLBACKS } from "@/lib/fallbacks";
import type { ExtractResult } from "@/lib/types";

export const dynamic = "force-dynamic";

// Email -> structured events/insights/actions (Haiku, fast + constrained).
export async function POST(req: Request) {
  const { emailId } = await req.json();
  const email = getEmail(emailId);
  if (!email) {
    return NextResponse.json(
      { events: [], insights: [], actions: [] },
      { status: 404 },
    );
  }

  try {
    const graph = people.map((p) => ({
      id: p.id,
      name: p.name,
      relationship: p.relationshipLabel,
      preferences: p.preferences,
    }));

    const res = await anthropic.messages.create({
      model: MODELS.EXTRACT,
      max_tokens: 1200,
      system: EXTRACT_SYSTEM,
      messages: [
        {
          role: "user",
          content: `Today is Monday, July 6, 2026. When a date has no explicit year, assume the current year (2026). Use full ISO8601 date-times and include the time of day whenever the email states one.\n\nEmail body:\n${email.body}\n\nRelationship graph:\n${JSON.stringify(graph)}`,
        },
      ],
    });

    const text = res.content.find((b) => b.type === "text");
    if (!text || text.type !== "text") throw new Error("No text block");

    const parsed = extractJson<ExtractResult>(text.text);
    // Guard: if the model returned nothing useful, prefer the curated fallback.
    if (
      !parsed.events?.length &&
      !parsed.insights?.length &&
      !parsed.actions?.length &&
      EXTRACT_FALLBACKS[emailId]
    ) {
      return NextResponse.json(EXTRACT_FALLBACKS[emailId]);
    }
    return NextResponse.json(parsed);
  } catch (err) {
    console.error("[/api/extract] falling back:", err);
    return NextResponse.json(
      EXTRACT_FALLBACKS[emailId] ?? { events: [], insights: [], actions: [] },
    );
  }
}
