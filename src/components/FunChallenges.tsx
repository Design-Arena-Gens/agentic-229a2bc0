"use client";

import { useState } from "react";

const CHALLENGES = [
  {
    title: "Scope Safari",
    description:
      "Speed-run five trivia questions about `$scope`, digest cycles, and watchers.",
    reward: "Unlock the Safari Badge sticker pack.",
  },
  {
    title: "Filter Fiesta",
    description:
      "Transform messy JSON into a polished leaderboard using built-in filters.",
    reward: "Earn a fiesta playlist to code along with.",
  },
  {
    title: "Directive Detective",
    description:
      "Refactor a jQuery widget into a reusable AngularJS directive with isolated scope.",
    reward: "Reveal a secret component blueprint template.",
  },
  {
    title: "ES6 Remix Battle",
    description:
      "Rewrite three legacy functions using arrow syntax, spreads, and default params.",
    reward: "Collect a remix soundboard for standups.",
  },
];

export function FunChallenges() {
  const [completed, setCompleted] = useState<Record<string, boolean>>({});

  const toggleChallenge = (title: string) => {
    setCompleted((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const completedCount = Object.values(completed).filter(Boolean).length;

  return (
    <section className="rounded-3xl bg-gradient-to-br from-rose-500 via-fuchsia-500 to-indigo-600 p-[1px] shadow-2xl">
      <div className="space-y-6 rounded-3xl bg-slate-950/90 p-8 text-white">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-black">Side Quests &amp; Fun Challenges</h2>
            <p className="max-w-xl text-sm text-white/70">
              Add these short missions between lessons to keep energy high.
              Every time you tick one off the list, you earn a playful reward.
            </p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 px-6 py-4 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-200">
              progress
            </p>
            <p className="mt-1 text-3xl font-extrabold">
              {completedCount}/{CHALLENGES.length}
            </p>
          </div>
        </header>
        <ul className="grid gap-4 md:grid-cols-2">
          {CHALLENGES.map((challenge) => {
            const isDone = completed[challenge.title];
            return (
              <li
                key={challenge.title}
                className={`flex h-full flex-col justify-between rounded-2xl border border-white/10 p-6 transition ${
                  isDone ? "bg-white/20" : "bg-white/5 hover:bg-white/10"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold">{challenge.title}</h3>
                    <button
                      type="button"
                      onClick={() => toggleChallenge(challenge.title)}
                      className={`rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest ${
                        isDone ? "bg-emerald-400 text-emerald-950" : "bg-white/20"
                      }`}
                    >
                      {isDone ? "Completed" : "Start"}
                    </button>
                  </div>
                  <p className="text-sm text-white/70">{challenge.description}</p>
                </div>
                <p className="mt-5 text-sm font-semibold text-amber-200">
                  Reward: {challenge.reward}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
