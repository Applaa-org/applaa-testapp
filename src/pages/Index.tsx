import { Link } from "@tanstack/react-router";
import { MadeWithApplaa } from "@/components/made-with-applaa";

const Index = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <div className="w-full max-w-3xl p-8 bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-200/60">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-sky-500 bg-clip-text text-transparent">
          WalkEasy
        </h1>
        <p className="mt-4 text-lg text-slate-700 dark:text-slate-300">
          Gentle, one-tap walks to brighten your day — no counting, no pressure.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/walk"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            Start a Walk
          </Link>

          <Link
            to="/history"
            className="inline-flex items-center justify-center px-6 py-4 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 focus:outline-none"
          >
            View Walks
          </Link>
        </div>

        <p className="mt-6 text-sm text-slate-500">
          Educational only — not fitness advice.
        </p>
      </div>

      <div className="mt-6 w-full max-w-md">
        <MadeWithApplaa />
      </div>
    </div>
  );
};

export default Index;