import { NextResponse } from "next/server";
import { anthropic, MODELS } from "@/lib/anthropic";
import { ANNOTATE_SYSTEM } from "@/lib/prompts";
import { getEvent, getPerson } from "@/lib/data";
import { ANNOTATE_FALLBACKS } from "@/lib/fallbacks";

export const dynamic = "force-dynamic";

// Event + relevant person profiles -> short context note (Haiku, plain text).
export async function POST(req: Request) {
  const { eventId } = await req.json();
  const event = getEvent(eventId);
  if (!event) {
    return NextResponse.json({ note: "" }, { status: 404 });
  }

  try {
    const profiles = event.attendees
      .map((id) => getPerson(id))
      .filter(Boolean)
      .map((p) => ({
        name: p!.name,
        relationship: p!.relationshipLabel,
        preferences: p!.preferences,
        recentContext: p!.recentContext,
      }));

    const res = await anthropic.messages.create({
      model: MODELS.ANNOTATE,
      max_tokens: 300,
      system: ANNOTATE_SYSTEM,
      messages: [
        {
          role: "user",
          content: `Event: ${JSON.stringify(event)}\n\nRelevant people: ${JSON.stringify(profiles)}`,
        },
      ],
    });

    const text = res.content.find((b) => b.type === "text");
    const note = text && text.type === "text" ? text.text.trim() : "";
    if (!note) throw new Error("Empty note");
    return NextResponse.json({ note });
  } catch (err) {
    console.error("[/api/annotate] falling back:", err);
    return NextResponse.json({
      note: ANNOTATE_FALLBACKS[eventId] ?? "No additional context for this event.",
    });
  }
}
