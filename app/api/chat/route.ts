import { anthropic, MODELS } from "@/lib/anthropic";
import { chatSystem } from "@/lib/prompts";
import { people, events } from "@/lib/data";

export const dynamic = "force-dynamic";

type ChatMessage = { role: "user" | "assistant"; content: string };

// Build the grounding context once — the full relationship graph + events is
// what makes chat responses feel specific (PRD 5.5 / 6.4).
function buildSystem(): string {
  const graph = people.map((p) => ({
    id: p.id,
    name: p.name,
    relationship: p.relationshipLabel,
    importantDates: p.importantDates,
    preferences: p.preferences,
    giftHistory: p.giftHistory,
    recentContext: p.recentContext,
  }));
  const recent = people.flatMap((p) =>
    p.recentContext.map((c) => `${p.name}: ${c.text}`),
  );
  return chatSystem(
    JSON.stringify(graph),
    JSON.stringify(events),
    JSON.stringify(recent),
  );
}

// A grounded canned reply used only if the live stream fails (e.g. no key).
function fallbackReply(messages: ChatMessage[]): string {
  const last = messages[messages.length - 1]?.content.toLowerCase() ?? "";
  if (last.includes("anderson"))
    return "Your meeting with David Anderson is Thursday, July 9 at 2 PM at Anderson RV Group in Sacramento. He wants to expand his rental fleet by 8–10 Class-C units — his last order was 3 Class-A motorhomes in Q1, so review that history and bring phased-delivery pricing. He's bringing his ops manager Sarah Kim, and he prefers morning meetings, so 2 PM is later than his usual.";
  if (last.includes("thursday"))
    return "Thursday, July 9 you've got two things: Emma's dentist cleaning at 10 AM (Bright Smiles), and your Anderson RV meeting at 2 PM in Sacramento. For Anderson, David wants to talk expanding his rental fleet by 8–10 Class-C units — leave by about 1:15 to make it across town.";
  if (last.includes("mike") || last.includes("torres") || last.includes("team"))
    return "Mike Torres, your VP of Sales, led the Q2 pipeline review and mentioned wanting more autonomy on regional accounts. His work anniversary is August 14 — worth marking. He's into bourbon and college football if you want to do something for it.";
  if (last.includes("sarah"))
    return "Sarah's birthday is July 18. She mentioned in her March 14 email wanting the Kindle Paperwhite ($89) for her commute — a nice step up from last year's spa gift card, and right on her wishlist.";
  if (last.includes("dad") || last.includes("father"))
    return "Your dad Robert's birthday is July 29. He's a Woodford Reserve fan and has been wanting to try a proper bourbon tasting experience — that or something for his August fishing trip to Lake Tahoe would land well.";
  if (last.includes("week") || last.includes("prep"))
    return "This week: Emma's dentist cleaning is July 9, your Anderson RV meeting is Thursday July 9 at 2 PM, Liam's soccer game is July 11, and Jake's zoo field trip is July 14 (sign the slip by the 11th and pack sunscreen). Sarah's birthday is coming up on the 18th.";
  return "I know your world — your family (Sarah, the kids Jake, Emma and Liam, your dad Robert, your mother-in-law Linda) and your work (your VP Mike Torres and clients like David Anderson at Anderson RV). Ask me about gift ideas, upcoming events, prepping for the week, or your next client meeting.";
}

export async function POST(req: Request) {
  const { messages } = (await req.json()) as { messages: ChatMessage[] };
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const s = anthropic.messages.stream({
          model: MODELS.CHAT,
          max_tokens: 1024,
          system: buildSystem(),
          messages,
        });
        for await (const event of s) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
      } catch (err) {
        console.error("[/api/chat] falling back:", err);
        // Stream the fallback word-by-word so it still feels alive.
        const words = fallbackReply(messages).split(" ");
        for (const w of words) {
          controller.enqueue(encoder.encode(w + " "));
          await new Promise((r) => setTimeout(r, 25));
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
