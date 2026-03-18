import { useEffect, useRef, useState } from "react";
import type { WalkRecord } from "../data/walks";

const STORAGE_KEY = "walkeasy_current";
const HISTORY_KEY = "walkeasy_history";
const DAILY_RESET_HOUR = 0; // midnight

function todayKey() {
  const d = new Date();
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
}

export function useWalk() {
  const [running, setRunning] = useState(false);
  const [startAt, setStartAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState<number>(0); // seconds
  const [completedWalk, setCompletedWalk] = useState<WalkRecord | null>(null);

  const timerRef = useRef<number | null>(null);

  // Load persisted state on mount and perform daily reset if necessary
  useEffect(() => {
    const nowKey = todayKey();
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { startAt: number; dateKey: string };
        if (parsed.dateKey === nowKey && parsed.startAt) {
          const seconds = Math.floor((Date.now() - parsed.startAt) / 1000);
          setStartAt(parsed.startAt);
          setElapsed(Math.max(0, seconds));
          setRunning(true);
        } else {
          // different day — clear
          localStorage.removeItem(STORAGE_KEY);
        }
      }
    } catch {
      // ignore
    }

    // Reset completedWalk if stored walk is from a prior day
    const lastCompleted = localStorage.getItem("walkeasy_last_complete");
    if (lastCompleted) {
      try {
        const parsed = JSON.parse(lastCompleted) as WalkRecord;
        if (!parsed.date.startsWith(nowKey)) {
          localStorage.removeItem("walkeasy_last_complete");
        } else {
          setCompletedWalk(parsed);
        }
      } catch {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Timer tick
  useEffect(() => {
    if (running) {
      timerRef.current = window.setInterval(() => {
        setElapsed((s) => s + 1);
      }, 1000);
      return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
      };
    }
  }, [running]);

  // Persist start state
  useEffect(() => {
    if (running && startAt) {
      const payload = { startAt, dateKey: todayKey() };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch {}
    } else {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
    }
  }, [running, startAt]);

  function start() {
    if (running) return;
    const now = Date.now();
    setStartAt(now);
    setElapsed(0);
    setRunning(true);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ startAt: now, dateKey: todayKey() }));
    } catch {}
  }

  function finish() {
    if (!running) return null;
    const now = Date.now();
    const seconds = Math.floor((now - (startAt ?? now)) / 1000);
    const minutes = Math.max(1, Math.round(seconds / 60));
    const record: WalkRecord = {
      id: `local_${now}`,
      date: new Date(now).toISOString(),
      durationMinutes: minutes,
      note: "A gentle walk — good for the mind.",
      mood: "content",
    };

    // Persist to history
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const arr: WalkRecord[] = raw ? JSON.parse(raw) : [];
      arr.unshift(record);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(arr.slice(0, 200)));
      localStorage.setItem("walkeasy_last_complete", JSON.stringify(record));
    } catch {}

    setCompletedWalk(record);
    setRunning(false);
    setStartAt(null);
    setElapsed(0);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    return record;
  }

  function cancel() {
    setRunning(false);
    setStartAt(null);
    setElapsed(0);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }

  function getHistory(): WalkRecord[] {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as WalkRecord[];
    } catch {
      return [];
    }
  }

  return {
    running,
    start,
    finish,
    cancel,
    elapsed,
    completedWalk,
    getHistory,
  };
}