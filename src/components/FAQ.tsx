const QUESTIONS = [
  {
    question: "Do I need prior Angular or framework experience?",
    answer:
      "Nope! We start from modern JavaScript fundamentals and build upward. The ES6 missions ensure you have the language tools you need before touching AngularJS-specific features.",
  },
  {
    question: "Is AngularJS still worth learning in 2025?",
    answer:
      "Absolutely if you maintain legacy apps, collaborate with teams migrating to modern Angular, or want to understand the foundations that inspired today’s frameworks. The course also teaches transferable concepts like data binding and component thinking.",
  },
  {
    question: "How practical is the curriculum?",
    answer:
      "Every lesson ends with a mini deliverable. The capstone project pulls everything together into a polished AngularJS app you can deploy and show off.",
  },
  {
    question: "How do I stay motivated?",
    answer:
      "We gamify the journey with side quests, playful rewards, and themed study sessions. Join the study squad on Discord to swap progress updates and celebrate wins.",
  },
];

export function FAQ() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
      <h2 className="text-3xl font-black text-slate-900">FAQ</h2>
      <p className="mt-2 text-sm text-slate-600">
        Quick answers so you can focus on mastering AngularJS.
      </p>
      <div className="mt-6 space-y-4">
        {QUESTIONS.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-slate-300 hover:bg-white"
          >
            <summary className="cursor-pointer select-none text-base font-semibold text-slate-900">
              {item.question}
            </summary>
            <p className="mt-3 text-sm text-slate-600">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
