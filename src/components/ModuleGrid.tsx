import { Module } from "@/data/modules";

type ModuleGridProps = {
  modules: Module[];
};

export function ModuleGrid({ modules }: ModuleGridProps) {
  return (
    <section className="space-y-6">
      <header className="space-y-3">
        <h2 className="text-3xl font-black text-slate-900">
          The playful learning path
        </h2>
        <p className="max-w-3xl text-lg text-slate-600">
          Four themed episodes walk you from modern JavaScript muscles to
          AngularJS mastery. Each one ends with a mini-project so the theory
          sticks.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {modules.map((module) => (
          <article
            key={module.id}
            className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <div
              className={`absolute inset-x-0 top-0 h-2 bg-gradient-to-r ${module.color}`}
            />
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                {module.conceptTag}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500 transition-colors group-hover:bg-slate-900 group-hover:text-white">
                {module.lessons.length} quests
              </span>
            </div>
            <h3 className="mt-3 text-2xl font-bold text-slate-900">
              {module.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {module.description}
            </p>
            <ul className="mt-5 space-y-3">
              {module.lessons.map((lesson) => (
                <li
                  key={lesson.title}
                  className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700 transition-colors group-hover:border-slate-200 group-hover:bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    <span>{lesson.duration}</span>
                    <span>{lesson.activity}</span>
                  </div>
                  <p className="mt-1 text-base font-semibold text-slate-900">
                    {lesson.title}
                  </p>
                  <p className="text-slate-600">{lesson.focus}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
