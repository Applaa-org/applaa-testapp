import React from "react";
import { Link } from "@tanstack/react-router";
import { mockWalks, type WalkRecord } from "../data/walks";

function formatDateLong(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HistoryDetail() {
  // Read walkId from the URL in a simple, SSR-safe way
  const [walk, setWalk] = React.useState<WalkRecord | null>(null);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const parts = window.location.pathname.split("/").filter(Boolean);
    const last = parts[parts.length - 1] ?? "";
    const walkId = decodeURIComponent(last);

    function findWalk(id: string): WalkRecord | null {
      try {
        const raw = localStorage.getItem("walkeasy_history");
        if (raw) {
          const arr = JSON.parse(raw) as WalkRecord[];
          const match = arr.find((w) => w.id === id);
          if (match) return match;
        }
      } catch {
        // fall through to mock data
      }
      return mockWalks.find((w) => w.id === id) ?? null;
    }

    if (walkId) {
      setWalk(findWalk(walkId));
    }
  }, []);

  if (!walk) {
    return (
      <div className="min-h-[40vh] text-center text-slate-600">
        Walk not found.
        <div className="mt-4">
          <Link to="/history" className="text-indigo-600 hover:underline">
            Back to History
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow-md p-6 border">
      <nav className="mb-4 text-sm text-slate-400">
        <Link to="/" className="hover:underline">
          Home
        </Link>{" "}
        /{" "}
        <Link to="/history" className="hover:underline">
          Walks
        </Link>{" "}
        /{" "}
        <span aria-current="page" className="text-slate-600">
          Details
        </span>
      </nav>

      <button
        onClick={() => window.history.back()}
        className="mb-4 text-indigo-600 hover:underline text-sm focus:outline-none"
        aria-label="Go back"
      >
        &larr; Back
      </button>

      <h1 className="text-2xl font-bold mb-2 text-slate-900">Walk Details</h1>

      <dl className="space-y-4">
        <div>
          <dt className="font-medium text-slate-700">Date & Time</dt>
          <dd className="text-slate-600">{formatDateLong(walk.date)}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-700">Duration</dt>
          <dd className="text-slate-600">{walk.durationMinutes} minutes</dd>
        </div>
        {walk.note && (
          <div>
            <dt className="font-medium text-slate-700">Note</dt>
            <dd className="text-slate-600">{walk.note}</dd>
          </div>
        )}
        {walk.mood && (
          <div>
            <dt className="font-medium text-slate-700">Mood</dt>
            <dd className="text-slate-600 capitalize">{walk.mood}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}