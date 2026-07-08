// Shared shapes for the AI endpoint responses.

export type SuggestionCategory =
  | "gift"
  | "event"
  | "relationship"
  | "prep"
  | "work";

export interface SuggestionSource {
  type: "email" | "preference" | "gift-history" | "event";
  detail: string;
}

export interface Suggestion {
  id: string;
  category: SuggestionCategory;
  headline: string;
  body: string;
  personId?: string;
  eventId?: string;
  sources: SuggestionSource[];
}

export interface ExtractedEvent {
  title: string;
  date: string;
  location?: string;
  attendees: string[];
  type: "school" | "personal" | "family" | "medical" | "work" | "other";
}
export interface ExtractedInsight {
  personId: string;
  insight: string;
  source: string;
}
export interface ExtractedAction {
  type: "packing" | "gift" | "rsvp" | "prep";
  description: string;
  eventId?: string;
}
export interface ExtractResult {
  events: ExtractedEvent[];
  insights: ExtractedInsight[];
  actions: ExtractedAction[];
}
