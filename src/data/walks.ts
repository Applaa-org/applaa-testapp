export interface WalkRecord {
  id: string;
  date: string; // ISO date-time
  durationMinutes: number;
  note?: string;
  mood?: "refreshed" | "calm" | "energized" | "content";
}

export const mockWalks: WalkRecord[] = [
  {
    id: "w1",
    date: "2026-03-17T18:05:00Z",
    durationMinutes: 22,
    note: "Evening stroll through the park — felt lighter.",
    mood: "calm",
  },
  {
    id: "w2",
    date: "2026-03-16T07:40:00Z",
    durationMinutes: 15,
    note: "Quick walk before coffee — gentle start to the day.",
    mood: "refreshed",
  },
  {
    id: "w3",
    date: "2026-03-15T12:20:00Z",
    durationMinutes: 30,
    note: "Midday walk with a friend — nice conversation.",
    mood: "energized",
  },
  {
    id: "w4",
    date: "2026-03-14T19:00:00Z",
    durationMinutes: 12,
    note: "Short neighborhood loop — calm and quiet.",
    mood: "calm",
  },
  {
    id: "w5",
    date: "2026-03-13T08:30:00Z",
    durationMinutes: 25,
    note: "Sunrise walk — felt refreshed and focused.",
    mood: "refreshed",
  },
  {
    id: "w6",
    date: "2026-03-12T17:10:00Z",
    durationMinutes: 18,
    note: "After-work walk to unwind.",
    mood: "content",
  },
  {
    id: "w7",
    date: "2026-03-11T11:40:00Z",
    durationMinutes: 10,
    note: "Short walk around the block — small win.",
    mood: "content",
  },
];