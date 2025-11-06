const LAB_STEPS = [
  {
    title: "Spin up the module",
    gist:
      "Create `app.module.js` and register your first AngularJS module. Add ng-app to the root element.",
    code: `angular.module('questLog', []);

// index.html
<body ng-app="questLog">
  <h1>Quest Log</h1>
</body>`,
  },
  {
    title: "Wire a controller",
    gist:
      "Define a controller that injects `$scope` and expose a quest list. Bind it with `ng-controller`.",
    code: `angular.module('questLog')
  .controller('QuestController', function ($scope) {
    $scope.quests = [
      { title: 'Collect 5 directives', status: 'in-progress' },
      { title: 'Master digest cycle', status: 'complete' },
    ];
  });

// index.html
<section ng-controller="QuestController">
  <h2>{{ quests.length }} Active Quests</h2>
</section>`,
  },
  {
    title: "Loop through data",
    gist:
      "Use `ng-repeat` to render the list, plus `ng-class` for dynamic styling.",
    code: `<li
  ng-repeat="quest in quests"
  ng-class="{'text-emerald-400': quest.status === 'complete'}"
>
  {{::quest.title}} — {{quest.status | uppercase}}
</li>`,
  },
  {
    title: "Add two-way binding",
    gist:
      "Let learners add custom quests with `ng-model` and keep the UI in sync.",
    code: `<form ng-submit="quests.push({ title: newQuest, status: 'in-progress' })">
  <input
    class="input"
    type="text"
    ng-model="newQuest"
    placeholder="Add a quest"
  />
  <button type="submit">Save Quest</button>
</form>`,
  },
];

export function AngularLab() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
      <header className="space-y-4">
        <h2 className="text-3xl font-black text-slate-900">
          AngularJS Quest Log Lab
        </h2>
        <p className="max-w-2xl text-base text-slate-600">
          Follow the steps to assemble a playful quest tracker. Each stage
          introduces a core AngularJS skill you&apos;ll reuse in the final
          project.
        </p>
      </header>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {LAB_STEPS.map((step, index) => (
          <article
            key={step.title}
            className="flex flex-col gap-4 rounded-2xl bg-slate-50 p-5 shadow-inner transition hover:bg-white"
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-slate-400">
              <span>Step {index + 1}</span>
              <span>Play Mode</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-900">
              {step.title}
            </h3>
            <p className="text-sm text-slate-600">{step.gist}</p>
            <pre className="rounded-xl bg-slate-900/90 p-4 text-xs font-mono leading-6 text-slate-100 shadow">
              {step.code}
            </pre>
          </article>
        ))}
      </div>
    </section>
  );
}
