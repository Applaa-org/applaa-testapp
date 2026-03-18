import React from "react";
import { MadeWithApplaa } from "@/components/made-with-applaa";

export default function Footer() {
  return (
    <footer className="mt-12 py-6">
      <div className="container mx-auto px-4">
        <div className="w-full bg-white/60 backdrop-blur-lg rounded-xl p-4 flex flex-col md:flex-row items-center justify-between border border-slate-200/50">
          <div className="text-sm text-slate-600">
            WalkEasy — gentle walking encouragement for everyday wellbeing.
          </div>
          <div className="mt-3 md:mt-0">
            <MadeWithApplaa />
          </div>
        </div>
      </div>
    </footer>
  );
}