const WEEKS = [
  {
    title: "Week 1 · JS Playground",
    focus:
      "ES6 warm-ups, DOM refresher, and building a toolkit of helper utilities.",
    output: "Ship a utility belt of helper functions you reuse later.",
  },
  {
    title: "Week 2 · AngularJS DNA",
    focus:
      "Dive into modules, controllers, directives, and set up the quest log app.",
    output: "Have a working AngularJS app with two-way data binding.",
  },
  {
    title: "Week 3 · Power-ups",
    focus:
      "Routing, services, API calls, and making the UI sparkle with ng-animate.",
    output: "Add multi-view navigation plus HTTP-powered data.",
  },
  {
    title: "Week 4 · Capstone Party",
    focus:
      "Refine, test, and deploy your playful AngularJS project. Celebrate wins!",
    output: "Launch day! Share the app with friends and capture feedback.",
  },
];

export function RoadmapTimeline() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-100 via-white to-slate-100 p-8 shadow-xl">
      <h2 className="text-3xl font-black text-slate-900">
        4-week roadmap to AngularJS mastery
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        Follow the structured timeline or mix and match modules—each week mixes
        ES6 practice with AngularJS labs.
      </p>
      <ol className="mt-8 space-y-6">
        {WEEKS.map((week, index) => (
          <li
            key={week.title}
            className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-inner"
          >
            <span className="absolute -left-3 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-900 text-sm font-bold text-white">
              {index + 1}
            </span>
            <h3 className="text-xl font-semibold text-slate-900">
              {week.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600">{week.focus}</p>
            <p className="mt-2 text-sm font-semibold text-emerald-600">
              Weekly win: {week.output}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
