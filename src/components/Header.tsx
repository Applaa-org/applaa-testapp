import React from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { Menu, Activity, Clock, Info, Mail } from "lucide-react";

export default function Header() {
  const nav = [
    { title: "Home", to: "/" },
    { title: "Walk", to: "/walk" },
    { title: "History", to: "/history" },
    { title: "About", to: "/about" },
    { title: "Contact", to: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl shadow-lg border-b border-slate-200/60">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-sky-400 flex items-center justify-center shadow-md">
            <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M3 12a9 9 0 1118 0" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M7 12a5 5 0 0010 0" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="font-semibold text-xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-sky-500">
            WalkEasy
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {nav.map((n) => (
            <Link
              key={n.title}
              to={n.to}
              className="text-slate-700 hover:text-indigo-600 transition-colors font-medium"
            >
              {n.title}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <button
            aria-label="Open menu"
            className="p-2 rounded-md bg-slate-100 hover:bg-slate-200"
            onClick={() => {
              // no complex mobile menu for simplicity — navigate to Walk
              window.location.href = "/walk";
            }}
          >
            <Menu size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}