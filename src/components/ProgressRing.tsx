import React from "react";

type Props = {
  seconds: number;
  goalMinutes?: number;
  size?: number;
};

export default function ProgressRing({ seconds, goalMinutes = 20, size = 140 }: Props) {
  const total = goalMinutes * 60;
  const pct = Math.min(1, seconds / total);
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - pct);

  const minutes = Math.max(0, Math.round(seconds / 60));

  return (
    <div className="flex flex-col items-center justify-center">
      <svg width={size} height={size} role="img" aria-label="Walk progress">
        <defs>
          <linearGradient id="g1" x1="0%" x2="100%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <g transform={`translate(${size / 2}, ${size / 2})`}>
          <circle r={radius} fill="none" stroke="#e6e9ee" strokeWidth="12" />
          <circle
            r={radius}
            fill="none"
            stroke="url(#g1)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={offset}
            transform="rotate(-90)"
            style={{ transition: "stroke-dashoffset 300ms linear" }}
          />
        </g>
      </svg>

      <div className="mt-3 text-center">
        <div className="text-2xl font-semibold text-slate-700">{minutes} min</div>
        <div className="text-sm text-slate-500">Walk time</div>
      </div>
    </div>
  );
}