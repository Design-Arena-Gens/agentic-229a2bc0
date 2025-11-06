export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-10 text-white shadow-2xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_55%)]" />
      <div className="relative grid gap-10 md:grid-cols-[1.25fr_1fr]">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-sm font-semibold uppercase tracking-wider text-emerald-200">
            AngularJS Adventure Mode
          </span>
          <h1 className="text-4xl font-black sm:text-5xl">
            Learn AngularJS from scratch with modern JavaScript skills and a
            playful, practical roadmap.
          </h1>
          <p className="text-lg text-slate-100/80">
            We mix ES6 warm-ups, hands-on AngularJS labs, and quirky missions so
            you can build real apps while having fun. By the finale you&apos;ll
            ship an app, understand the &quot;why&quot; behind the framework, and
            have a toolkit of reusable patterns.
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              "ES6 practice quests",
              "AngularJS labs",
              "Gamified progress map",
              "Project-first learning",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full bg-emerald-400/15 px-4 py-1 text-sm font-medium text-emerald-200 backdrop-blur"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="relative isolate flex flex-col justify-between gap-6 rounded-3xl bg-white/10 p-6 text-slate-900 shadow-lg">
          <div className="rounded-2xl bg-white/80 p-4 text-left shadow-md">
            <h2 className="text-xl font-semibold text-slate-900">
              Boot-up Checklist
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>Install VS Code + AngularJS snippet pack</li>
              <li>Clone the starter repo &amp; run `npm install`</li>
              <li>Save the docs: angularjs.org / developer.mozilla.org</li>
            </ul>
          </div>
          <div className="grid gap-3 rounded-2xl bg-slate-900/80 p-4 text-left text-slate-100 shadow-inner">
            <p className="text-xs uppercase tracking-widest text-emerald-300">
              Weekly Flow
            </p>
            <div className="flex items-center justify-between text-sm font-semibold">
              <span>Monday</span>
              <span>ES6 Mission</span>
            </div>
            <div className="flex items-center justify-between text-sm font-semibold">
              <span>Wednesday</span>
              <span>Angular Lab</span>
            </div>
            <div className="flex items-center justify-between text-sm font-semibold">
              <span>Friday</span>
              <span>Ship &amp; Share</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
