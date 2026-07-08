import type { Suggestion, ExtractResult } from "@/lib/types";

// Curated, grounded fallback suggestions. Used only if the live Opus call fails
// or no API key is set — so the Home feed (the demo's first impression) is never
// empty. These match the PRD "good" quality bar: specific people, dates, prices.
export const FALLBACK_SUGGESTIONS: Suggestion[] = [
  {
    id: "s_sarah_bday",
    category: "gift",
    headline: "Sarah's birthday is in 12 days.",
    body: "In her email on March 14 she mentioned wanting the Kindle Paperwhite for her commute. It's currently $89 on Amazon — a step up from last year's spa gift card and directly on her stated wishlist.",
    personId: "p_sarah",
    eventId: "e_sarah_bday",
    sources: [
      { type: "email", detail: "Mar 14 — \"I'd love the Kindle Paperwhite for my commute\"" },
      { type: "gift-history", detail: "Last birthday: spa day gift card (she loved it)" },
    ],
  },
  {
    id: "s_jake_fieldtrip",
    category: "prep",
    headline: "Jake's zoo field trip is July 14 — here's the packing list.",
    body: "The permission slip needs signing by July 11. He'll need sunscreen, a water bottle, closed-toe shoes, and $15 for lunch. Forecast is 78° and sunny, so pack the sunscreen the night before.",
    personId: "p_jake",
    eventId: "e_jake_fieldtrip",
    sources: [
      { type: "email", detail: "Lincoln Elementary — field trip permission slip" },
      { type: "event", detail: "Zoo Field Trip • July 14, bus departs 8:30 AM" },
    ],
  },
  {
    id: "s_anderson_meeting",
    category: "work",
    headline: "Prep the Anderson RV meeting — Thursday at 2 PM in Sacramento.",
    body: "David Anderson wants to expand his rental division by 8–10 Class-C units; his last order was 3 Class-A motorhomes in Q1. Review that order history and bring phased-delivery pricing — his ops manager Sarah Kim is joining. It's cross-town, so leave by 1:15 PM.",
    personId: "david-anderson",
    eventId: "e_anderson_meeting",
    sources: [
      { type: "email", detail: "David Anderson — \"expand the fleet by 8–10 Class-C units\"" },
      { type: "event", detail: "Meeting • Thu July 9, 2:00 PM at Anderson RV, Sacramento" },
    ],
  },
];

// Curated extract results per email — the reveal always shows sensible data,
// even with no API key. The field-trip email is the demo's centerpiece.
export const EXTRACT_FALLBACKS: Record<string, ExtractResult> = {
  em_fieldtrip: {
    events: [
      {
        title: "Jake's Zoo Field Trip",
        date: "2026-07-14T08:30:00",
        location: "City Zoo",
        attendees: ["p_jake"],
        type: "school",
      },
    ],
    insights: [
      {
        personId: "p_jake",
        insight:
          "Jake's 4th grade class trip. The permission slip requires sunscreen, a water bottle, closed-toe shoes, and $15 for lunch.",
        source: "Lincoln Elementary permission slip",
      },
    ],
    actions: [
      {
        type: "packing",
        description:
          "Pack sunscreen, a water bottle, and closed-toe shoes, plus $15 for lunch. Forecast is 78° and sunny. Sign and return the slip by July 11.",
        eventId: "e_jake_fieldtrip",
      },
    ],
  },
  em_wedding: {
    events: [
      {
        title: "Dan & Priya's Wedding",
        date: "2026-07-26T16:00:00",
        location: "The Grand Vineyard Estate",
        attendees: [],
        type: "personal",
      },
    ],
    insights: [],
    actions: [
      {
        type: "rsvp",
        description: "RSVP by July 15. Dress code is garden formal.",
        eventId: "e_wedding",
      },
      {
        type: "gift",
        description:
          "Registry is at Crate & Barrel — a $75–$120 gift is well-matched for a couple's wedding.",
      },
    ],
  },
  em_mil_bday: {
    events: [
      {
        title: "Linda's 65th Birthday",
        date: "2026-07-25T00:00:00",
        attendees: ["p_linda"],
        type: "family",
      },
    ],
    insights: [
      {
        personId: "p_linda",
        insight:
          "Turning 65 — a milestone. No perfume (she's scent-sensitive); she's been loving her orchids.",
        source: "Sarah's email",
      },
    ],
    actions: [
      {
        type: "gift",
        description:
          "Get something for the garden — an orchid or gardening gear. Avoid perfume. Consider a small family dinner.",
        eventId: "e_linda_bday",
      },
    ],
  },
  em_amazon: {
    events: [],
    insights: [
      {
        personId: "p_jake",
        insight:
          "Rawlings youth baseball glove ($54.99) ordered — arriving Wednesday, July 8.",
        source: "Amazon order confirmation",
      },
    ],
    actions: [],
  },
  em_dentist: {
    events: [
      {
        title: "Emma's Dentist Appointment",
        date: "2026-07-09T10:00:00",
        location: "Bright Smiles Pediatric Dental",
        attendees: ["p_emma"],
        type: "medical",
      },
    ],
    insights: [
      {
        personId: "p_emma",
        insight: "Routine cleaning with Dr. Patel.",
        source: "Appointment reminder",
      },
    ],
    actions: [
      {
        type: "prep",
        description: "Arrive 10 minutes early to update any paperwork.",
        eventId: "e_emma_dentist",
      },
    ],
  },
  em_jake_championship: {
    events: [
      {
        title: "Jake's Little League Championship",
        date: "2026-07-20T11:00:00",
        location: "Memorial Ballpark",
        attendees: ["p_jake"],
        type: "personal",
      },
    ],
    insights: [
      {
        personId: "p_jake",
        insight:
          "Jake's team made the championship. It's his first All-Star season as an 11-year-old shortstop, so this is a milestone game — bring the camera.",
        source: "Coach Ramirez's email",
      },
    ],
    actions: [
      {
        type: "prep",
        description:
          "Players arrive by 10:15 AM for warmups in home whites and cleats. There's a snack-and-drinks sign-up. Plan to be at Memorial Ballpark by 10:15.",
        eventId: "e_jake_championship",
      },
    ],
  },
  em_anderson: {
    events: [
      {
        title: "Meeting with Anderson RV Group",
        date: "2026-07-09T14:00:00",
        location: "Anderson RV Group, 4500 Auburn Blvd, Sacramento",
        attendees: ["david-anderson"],
        type: "work",
      },
    ],
    insights: [
      {
        personId: "david-anderson",
        insight:
          "David wants to expand his rental division by 8–10 Class-C units. His last order was 3 Class-A motorhomes in Q1, and he's bringing his ops manager, Sarah Kim.",
        source: "David's email",
      },
    ],
    actions: [
      {
        type: "prep",
        description:
          "Review the Q1 order history and prep fleet-expansion pricing (phased delivery for 8–10 Class-C units) before Thursday. It's cross-town in Sacramento — leave by 1:15 PM.",
        eventId: "e_anderson_meeting",
      },
    ],
  },
};

// Curated calendar context notes per event — the bottom sheet always has
// something grounded to show even without an API key.
export const ANNOTATE_FALLBACKS: Record<string, string> = {
  e_liam_soccer:
    "Liam's U7 soccer game at Riverside Park, Field 3. It's his first season — bring his cleats, a water bottle, and a folding chair. Games run about an hour.",
  e_jake_fieldtrip:
    "Jake's zoo field trip. Per the permission slip he'll need sunscreen, a water bottle, closed-toe shoes, and $15 for lunch. Forecast is 78° and sunny — sign the slip by July 11.",
  e_sarah_bday:
    "Sarah's birthday. She mentioned wanting the Kindle Paperwhite ($89) for her commute — a nice step up from last year's spa gift card. She's not a fan of surprise parties, so keep it low-key.",
  e_family_dinner:
    "Family dinner at your dad Robert's place. He loves to grill and is a Woodford Reserve fan — bringing a bottle would be a welcome touch. All three kids will be there.",
  e_jake_championship:
    "Jake's Little League championship — he made the All-Star team this year, so it's a big one. Bring the camera, sunscreen, and snacks for the dugout.",
  e_emma_recital:
    "Emma's dance recital at the Lincoln Arts Center — her first-ever solo. Arrive early for a good seat and flowers afterward would make her night. She loves the color purple.",
  e_linda_bday:
    "Linda's 65th birthday — a milestone. She's scent-sensitive, so no perfume; she'd love anything for the garden, especially orchids. Sarah suggested a small family dinner.",
  e_wedding:
    "Dan & Priya's wedding at The Grand Vineyard Estate. Dress code is garden formal; ceremony at 4 PM. RSVP by July 15 and their registry is at Crate & Barrel ($75–$120 is a solid range).",
  e_dad_bday:
    "Your dad Robert's birthday. He's been wanting to try a proper bourbon tasting experience, and he's planning a Lake Tahoe fishing trip in August — a nice bourbon or fishing gear would land well.",
  e_emma_dentist:
    "Emma's routine cleaning with Dr. Patel at Bright Smiles. Arrive 10 minutes early to update paperwork. She's allergic to peanuts — worth a quick mention if they hand out any treats.",
  e_anderson_meeting:
    "Meeting with David Anderson at Anderson RV Group, 4500 Auburn Blvd in Sacramento. He wants to expand his rental division by 8–10 Class-C units — his last order was 3 Class-A motorhomes in Q1, so review that history and bring phased-delivery pricing. He prefers morning meetings and is bringing his ops manager, Sarah Kim. It's cross-town, so leave by 1:15 PM to arrive with a buffer.",
};
