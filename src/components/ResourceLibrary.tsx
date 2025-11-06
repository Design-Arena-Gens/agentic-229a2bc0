const RESOURCES = [
  {
    title: "AngularJS Official Docs",
    description:
      "The canonical reference with API docs, guide sections, and migration stories.",
    link: "https://docs.angularjs.org/api",
    vibe: "bookmark me",
  },
  {
    title: "Exploring ES6 by Axel Rauschmayer",
    description:
      "A thorough, friendly guide to modern JavaScript available for free online.",
    link: "https://exploringjs.com/es6/",
    vibe: "deep dive",
  },
  {
    title: "Supercharged UI Patterns for AngularJS",
    description:
      "A curated set of patterns for directives, view-model architecture, and testing.",
    link: "https://github.com/angular/angular.js/wiki/Best-Practices",
    vibe: "patterns",
  },
  {
    title: "ng-animate Fun Pack",
    description:
      "Drop-in animations to make your AngularJS app feel alive with minimal CSS.",
    link: "https://github.com/angles-on-animate/fun-pack",
    vibe: "animations",
  },
];

export function ResourceLibrary() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Resource Library</h2>
          <p className="text-sm text-slate-600">
            Keep this toolkit handy for deeper dives while you progress through
            the quests.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-slate-300 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
          latest drop
        </span>
      </div>
      <ul className="mt-6 divide-y divide-slate-100">
        {RESOURCES.map((resource) => (
          <li key={resource.title} className="flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                {resource.vibe}
              </p>
              <h3 className="text-xl font-semibold text-slate-900">
                {resource.title}
              </h3>
              <p className="max-w-xl text-sm text-slate-600">
                {resource.description}
              </p>
            </div>
            <a
              href={resource.link}
              className="inline-flex items-center gap-2 self-start rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-slate-700"
              target="_blank"
              rel="noreferrer"
            >
              Open resource
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
