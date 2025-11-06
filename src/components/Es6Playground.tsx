"use client";

import { useMemo, useState } from "react";

type PlaygroundSnippet = {
  id: string;
  title: string;
  description: string;
  snippet: string;
  challenge: string;
  solution: string;
};

const SNIPPETS: PlaygroundSnippet[] = [
  {
    id: "destructuring",
    title: "Treasure Destructuring",
    description:
      "Unpack nested objects to quickly grab the loot you need without the noise.",
    snippet: `const treasureMap = {
  location: "Skull Island",
  coordinates: {
    lat: 12.9,
    lng: -77.3,
  },
  loot: ["sapphires", "gold doubloons", "arcade tokens"],
};

// TODO: extract location and the first loot item`,
    challenge:
      "Grab `location` and `firstLoot` from `treasureMap` using destructuring.",
    solution: `const {
  location,
  loot: [firstLoot],
} = treasureMap;`,
  },
  {
    id: "spread",
    title: "Spread Operator Remix",
    description:
      "Mix two soundboards together while adding a signature catchphrase at the end.",
    snippet: `const heroLines = ["To the code cave!", "Deploy the app!"];
const sidekickLines = ["On it!", "Need snacks?"];

// TODO: combine lines into a new array with "High five!" at the end`,
    challenge:
      "Use spread syntax to build `scriptLines` that contains every line plus “High five!”",
    solution: `const scriptLines = [
  ...heroLines,
  ...sidekickLines,
  "High five!",
];`,
  },
  {
    id: "template",
    title: "Template Literal DJ",
    description:
      "Use interpolation to generate hype messages for your AngularJS study crew.",
    snippet: `const learner = "Sam";
const skill = "directives";
const mood = "legendary";

// TODO: create message like "Sam just mastered directives. Legendary!"`,
    challenge:
      "Craft `message` with a template literal mixing the variables and a period before the mood.",
    solution:
      'const message = `${learner} just mastered ${skill}. ${mood}!`;',
  },
];

export function Es6Playground() {
  const [activeId, setActiveId] = useState<string>(SNIPPETS[0].id);
  const activeSnippet = useMemo(
    () => SNIPPETS.find((snippet) => snippet.id === activeId)!,
    [activeId],
  );

  return (
    <section className="grid gap-6 rounded-3xl bg-gradient-to-br from-blue-50 via-white to-purple-50 p-8 shadow-inner md:grid-cols-[1fr_1.1fr]">
      <div className="space-y-5">
        <h2 className="text-3xl font-black text-slate-900">
          ES6 Playground Missions
        </h2>
        <p className="text-base text-slate-600">
          Try the micro challenges below to cement modern JavaScript syntax you
          will immediately use inside AngularJS controllers and services.
        </p>
        <div className="flex flex-wrap gap-3">
          {SNIPPETS.map((snippet) => (
            <button
              key={snippet.id}
              type="button"
              onClick={() => setActiveId(snippet.id)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                snippet.id === activeId
                  ? "border-blue-600 bg-blue-600 text-white shadow"
                  : "border-blue-200 bg-white text-blue-700 hover:border-blue-400"
              }`}
            >
              {snippet.title}
            </button>
          ))}
        </div>
        <p className="text-xs uppercase tracking-[0.3em] text-blue-500">
          switch tabs to reveal new quest cards
        </p>
      </div>
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-lg backdrop-blur">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">
            {activeSnippet.title}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{activeSnippet.description}</p>
        </div>
        <div className="rounded-xl bg-slate-900/90 p-5 text-sm font-mono leading-6 text-emerald-100 shadow-inner">
          <pre className="whitespace-pre-wrap">{activeSnippet.snippet}</pre>
        </div>
        <p className="text-sm font-medium text-slate-700">
          Challenge: {activeSnippet.challenge}
        </p>
        <details className="group rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600 transition">
          <summary className="cursor-pointer select-none text-base font-semibold text-blue-600 group-open:text-purple-600">
            Reveal solution
          </summary>
          <pre className="mt-3 whitespace-pre-wrap rounded-lg bg-white p-4 font-mono text-slate-900 shadow-inner">
            {activeSnippet.solution}
          </pre>
          <p className="mt-2 text-xs text-slate-500">
            Hint: Test these snippets in the browser console or a JS playground
            while you follow the AngularJS lessons.
          </p>
        </details>
      </div>
    </section>
  );
}
