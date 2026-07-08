import Anthropic from "@anthropic-ai/sdk";

// Single shared client. Server-side only — the API key never reaches the browser.
export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// All model IDs live here so they can be swapped in one place (PRD Section 3.4).
// Routing is deliberate — do not downgrade to save tokens (PRD Section 1.3 / 11).
export const MODELS = {
  // Reasoning-heavy, user-facing paths — frontier quality where Josh feels it.
  SUGGEST: "claude-opus-4-7",
  CHAT: "claude-opus-4-7",
  // Fast, structured, constrained paths — Haiku keeps reveals snappy.
  EXTRACT: "claude-haiku-4-5",
  ANNOTATE: "claude-haiku-4-5",
} as const;
