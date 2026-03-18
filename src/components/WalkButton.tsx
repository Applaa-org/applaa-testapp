import React from "react";
import { cn } from "@/lib/utils";

type Props = {
  running: boolean;
  onStart: () => void;
  onFinish: () => void;
  onCancel?: () => void;
};

export default function WalkButton({ running, onStart, onFinish, onCancel }: Props) {
  return (
    <div className="flex flex-col items-center gap-4">
      {!running ? (
        <button
          onClick={onStart}
          className={cn(
            "w-64 md:w-80 px-8 py-6 rounded-2xl font-bold text-xl text-white shadow-2xl",
            "bg-gradient-to-br from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600",
          )}
          aria-label="Start Walk"
        >
          Start Walk
        </button>
      ) : (
        <>
          <button
            onClick={onFinish}
            className={cn(
              "w-64 md:w-80 px-8 py-6 rounded-2xl font-bold text-xl text-white shadow-2xl",
              "bg-rose-500 hover:bg-rose-600",
            )}
            aria-label="Finish Walk"
          >
            Finish Walk
          </button>
          <button
            onClick={onCancel}
            className="text-sm text-slate-600 underline"
            aria-label="Cancel Walk"
          >
            Cancel
          </button>
        </>
      )}
    </div>
  );
}