import React from "react";

const team = [
  {
    name: "Aria Walker",
    role: "Founder & Designer",
    bio: "Passionate about gentle encouragement and mindful movement.",
    avatar: "https://i.pravatar.cc/64?img=32",
  },
  {
    name: "Jasper Lee",
    role: "Lead Developer",
    bio: "Building simple, accessible wellness apps with care.",
    avatar: "https://i.pravatar.cc/64?img=12",
  },
  {
    name: "Lina Torres",
    role: "Community Manager",
    bio: "Connecting users and gathering feedback to make WalkEasy better.",
    avatar: "https://i.pravatar.cc/64?img=51",
  },
];

export default function About() {
  return (
    <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-xl rounded-xl p-8 shadow-xl border border-slate-200/60">
      <h1 className="text-3xl font-bold mb-6 text-indigo-700">About WalkEasy</h1>

      <p className="mb-4 text-slate-700">
        WalkEasy is dedicated to encouraging daily walking without pressure, tracking, or
        complexity. This app helps you enjoy gentle movement with simple one-tap controls and
        friendly visuals.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4 text-indigo-600">Meet the Team</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {team.map((member) => (
          <div
            key={member.name}
            className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center text-center"
          >
            <img
              src={member.avatar}
              alt={`${member.name}'s avatar`}
              className="w-16 h-16 rounded-full mb-3"
              loading="lazy"
            />
            <h3 className="text-lg font-semibold text-slate-900">{member.name}</h3>
            <p className="text-indigo-500 text-sm mb-2">{member.role}</p>
            <p className="text-sm text-slate-600">{member.bio}</p>
          </div>
        ))}
      </div>

      <p className="mt-8 text-xs text-slate-500">
        Disclaimer: WalkEasy is for educational purposes only and is not fitness advice.
      </p>
    </div>
  );
}