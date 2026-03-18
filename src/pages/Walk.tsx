import React from "react";
import WalkButton from "@/components/WalkButton";
import ProgressRing from "@/components/ProgressRing";
import { useWalk } from "@/hooks/useWalk";
import { toast } from "sonner";

export default function Walk() {
  const { running, start, finish, cancel, elapsed } = useWalk();

  function handleStart() {
    start();
    toast.message("Walk started — enjoy a gentle stroll.", { duration: 3000 });
  }

  async function handleFinish() {
    const record = finish();
    toast.success("Nice walk! Great job.");
    // small celebratory UI: minimal, accessible
    // show ephemeral confetti with simple animation
    triggerCelebration();
    return record;
  }

  function triggerCelebration() {
    const root = document.getElementById("walk-celebration");
    if (!root) return;
    root.animate(
      [
        { transform: "translateY(0) scale(0.9)", opacity: 0 },
        { transform: "translateY(-8px) scale(1)", opacity: 1 },
      ],
      { duration: 600, easing: "ease-out" },
    );
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <h2 className="text-3xl font-bold text-slate-800">One-tap Walk</h2>
      <p className="text-sm text-slate-600 max-w-xl text-center">
        Tap Start, walk freely, and tap Finish when you feel done — no counting, no pressure.
      </p>

      <div className="flex flex-col md:flex-row items-center gap-8">
        <ProgressRing seconds={elapsed} goalMinutes={20} />

        <div className="flex flex-col items-center gap-6">
          <WalkButton
            running={running}
            onStart={handleStart}
            onFinish={handleFinish}
            onCancel={() => {
              cancel();
              toast.message("Walk cancelled.");
            }}
          />

          <div id="walk-celebration" aria-hidden className="w-44 h-28 relative pointer-events-none">
            {/* Simple balloon/celebration visuals */}
            <div className="absolute left-4 top-6 w-8 h-12 rounded-full bg-pink-400 opacity-90 animate-bounce-slow" />
            <div className="absolute left-16 top-2 w-10 h-14 rounded-full bg-amber-400 opacity-90 animate-bounce-slower" />
            <div className="absolute left-28 top-8 w-6 h-10 rounded-full bg-sky-400 opacity-90 animate-bounce-slow" />
          </div>

          <div className="text-xs text-slate-500 text-center max-w-xs">
            Daily reset at midnight — your walks are saved locally and shown on the History page.
          </div>
        </div>
      </div>
    </div>
  );
}