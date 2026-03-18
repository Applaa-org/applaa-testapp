import React, { useMemo, useState } from "react";
import { mockWalks, type WalkRecord } from "@/data/walks";
import { Link } from "@tanstack/react-router";

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

export default function History() {
  // Load saved local history
  const localRaw = typeof window !== "undefined" ? localStorage.getItem("walkeasy_history") : null;
  let localList: WalkRecord[] = [];
  if (localRaw) {
    try {
      localList = JSON.parse(localRaw);
    } catch {}
  }

  const combined = useMemo(() => {
    // merge: local walks first, then mock (but avoid duplicate ids)
    const seen = new Set<string>();
    const list: WalkRecord[] = [];
    localList.forEach((w) => {
      if (!seen.has(w.id)) {
        seen.add(w.id);
        list.push(w);
      }
    });
    mockWalks.forEach((w) => {
      if (!seen.has(w.id)) {
        seen.add(w.id);
        list.push(w);
      }
    });
    return list;
  }, [localRaw]);

  // simple pagination
  const [page, setPage] = useState(0);
  const pageSize = 6;
  const pageCount = Math.ceil(combined.length / pageSize);

  const pageItems = combined.slice(page * pageSize, page * pageSize + pageSize);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Walk History</h2>
          <p className="text-sm text-slate-500">A gentle log of recent walks.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {pageItems.map((w) => (
          <div key={w.id} className="p-4 bg-white rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-slate-800">{formatDate(w.date)}</div>
                <div className="text-sm text-slate-500">{w.note}</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold">{w.durationMinutes}m</div>
                <div className="text-xs text-slate-400">{w.mood}</div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <Link to={`/history/${encodeURIComponent(w.id)}`} className="text-xs text-indigo-600 hover:underline">
                View details
              </Link>
              <button
                className="text-xs text-slate-500 hover:text-rose-600"
                onClick={() => {
                  // allow removing locally-saved walks only (ids starting with local_)
                  if (!w.id.startsWith("local_")) return;
                  const raw = localStorage.getItem("walkeasy_history");
                  if (!raw) return;
                  try {
                    const arr = JSON.parse(raw) as WalkRecord[];
                    const filtered = arr.filter((x) => x.id !== w.id);
                    localStorage.setItem("walkeasy_history", JSON.stringify(filtered));
                    window.location.reload();
                  } catch {}
                }}
                aria-label="Delete walk"
                title="Delete (local only)"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          className="px-3 py-2 rounded-md bg-white border"
        >
          Prev
        </button>
        <div className="text-sm text-slate-600">
          Page {page + 1} / {pageCount || 1}
        </div>
        <button
          onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
          disabled={page >= pageCount - 1}
          className="px-3<applaa-write path="src/pages/History.tsx" description="History list combining mock data and local walks with pagination and detail links">
import React, { useMemo, useState } from "react";
import { mockWalks, type WalkRecord } from "@/data/walks";
import { Link } from "@tanstack/react-router";

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

export default function History() {
  // Load saved local history
  const localRaw = typeof window !== "undefined" ? localStorage.getItem("walkeasy_history") : null;
  let localList: WalkRecord[] = [];
  if (localRaw) {
    try {
      localList = JSON.parse(localRaw);
    } catch {}
  }

  const combined = useMemo(() => {
    // merge: local walks first, then mock (but avoid duplicate ids)
    const seen = new Set<string>();
    const list: WalkRecord[] = [];
    localList.forEach((w) => {
      if (!seen.has(w.id)) {
        seen.add(w.id);
        list.push(w);
      }
    });
    mockWalks.forEach((w) => {
      if (!seen.has(w.id)) {
        seen.add(w.id);
        list.push(w);
      }
    });
    return list;
  }, [localRaw]);

  // simple pagination
  const [page, setPage] = useState(0);
  const pageSize = 6;
  const pageCount = Math.ceil(combined.length / pageSize);

  const pageItems = combined.slice(page * pageSize, page * pageSize + pageSize);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Walk History</h2>
          <p className="text-sm text-slate-500">A gentle log of recent walks.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {pageItems.map((w) => (
          <div key={w.id} className="p-4 bg-white rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-slate-800">{formatDate(w.date)}</div>
                <div className="text-sm text-slate-500">{w.note}</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold">{w.durationMinutes}m</div>
                <div className="text-xs text-slate-400 capitalize">{w.mood}</div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <Link to={`/history/${encodeURIComponent(w.id)}`} className="text-xs text-indigo-600 hover:underline">
                View details
              </Link>
              <button
                className="text-xs text-slate-500 hover:text-rose-600"
                onClick={() => {
                  // allow removing locally-saved walks only (ids starting with local_)
                  if (!w.id.startsWith("local_")) return;
                  const raw = localStorage.getItem("walkeasy_history");
                  if (!raw) return;
                  try {
                    const arr = JSON.parse(raw) as WalkRecord[];
                    const filtered = arr.filter((x) => x.id !== w.id);
                    localStorage.setItem("walkeasy_history", JSON.stringify(filtered));
                    window.location.reload();
                  } catch {}
                }}
                aria-label="Delete walk"
                title="Delete (local only)"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          className="px-3 py-2 rounded-md bg-white border disabled:opacity-50"
          aria-label="Previous page"
        >
          Prev
        </button>
        <div className="text-sm text-slate-600">
          Page {page + 1} / {pageCount || 1}
        </div>
        <button
          onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
          disabled={page >= pageCount - 1}
          className="px-3 py-2 rounded-md bg-white border disabled:opacity-50"
          aria-label="Next page"
        >
          Next
        </button>
      </div>
    </div>
  );
}