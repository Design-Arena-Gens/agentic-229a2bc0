export function CallToAction() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 p-10 text-white shadow-2xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_55%)]" />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl space-y-3">
          <h2 className="text-3xl font-black">
            Ready to start the AngularJS quest?
          </h2>
          <p className="text-sm text-white/75">
            Grab the full course kit with lesson videos, printable cheat sheets,
            and the quest log app starter repo. New cohorts kick off every
            Monday—jump in and bring a friend.
          </p>
        </div>
        <div className="flex flex-col gap-3 md:text-right">
          <a
            href="https://example.com/enroll"
            className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-3 text-base font-semibold text-emerald-950 shadow-lg transition hover:bg-emerald-300"
          >
            Enroll &amp; Download Kit
          </a>
          <span className="text-xs uppercase tracking-[0.35em] text-emerald-200">
            bring your curiosity + favorite playlist
          </span>
        </div>
      </div>
    </section>
  );
}
