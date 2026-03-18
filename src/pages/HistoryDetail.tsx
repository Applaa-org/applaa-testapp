import React from "react";
import { Link, useRouter } from "@tanstack/react-router";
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
  // Use the router location to extract the walkId from the URL path.
  // This avoids using useParams which expects a specific argument shape here.
  const router = useRouter();
  const pathname = router.state.location.pathname;
  const walkId = React.useMemo(() => {
    if (!pathname) return undefined;
    const parts = pathname.split("/");
    const last = parts[parts.length - 1];
    return last ? decodeURIComponent(last) : undefined;
  }, [pathname]);

  const [walk, setWalk] = React.useState<WalkRecord | null>(null);

  React.useEffect(() => {
    if (!walkId) return;

    function findWalk(id: string): WalkRecord | null {
      // Try localStorage history first
      if (typeof window !== "undefined") {
        const raw = localStorage.getItem("walkeasy_history");
        if (raw) {
          try {
            const arr = JSON.parse(raw) as WalkRecord[];
            const found = arr.find((w) => w.id === id);
            if (found) return found;
          } catch {
            // ignore parse errors
          }
        }
      }

      // fallback to mock data
      return mockWalks.find((w) => w.id === id) ?? null;
    }

    setWalk(findWalk(walkId));
  }, [walkId]);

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
        onClick={() => router.history.back()}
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