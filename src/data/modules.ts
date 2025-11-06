export type Lesson = {
  title: string;
  duration: string;
  focus: string;
  activity: string;
};

export type Module = {
  id: string;
  title: string;
  description: string;
  conceptTag: string;
  color: string;
  lessons: Lesson[];
};

export const modules: Module[] = [
  {
    id: "prep",
    title: "JavaScript Warm-Up",
    description:
      "Kick off with modern JS essentials so AngularJS feels like a natural next step.",
    conceptTag: "ES6 essentials",
    color: "from-emerald-400 to-emerald-600",
    lessons: [
      {
        title: "Variables & Let vs Const",
        duration: "25 min",
        focus: "Understand block scoping and hoisting with the help of emoji flash cards.",
        activity: "Refactor an old var-based snippet into friendlier let/const code.",
      },
      {
        title: "Arrow Functions & this",
        duration: "30 min",
        focus: "Translate quirky function expressions into sleek arrow functions.",
        activity: "Rescue a frustrated hamster mascot by fixing broken callbacks.",
      },
      {
        title: "Template Strings & Destructuring",
        duration: "35 min",
        focus: "Craft readable strings and unpack objects like a pro.",
        activity: "Compose a travel postcard generator for your future Angular app.",
      },
    ],
  },
  {
    id: "core",
    title: "AngularJS Core Concepts",
    description:
      "Discover the magic behind modules, controllers, and directives the AngularJS way.",
    conceptTag: "Framework foundation",
    color: "from-sky-400 to-indigo-600",
    lessons: [
      {
        title: "Hello Module!",
        duration: "25 min",
        focus: "Create and bootstrap your first AngularJS module.",
        activity: "Animate a confetti burst when your first binding works.",
      },
      {
        title: "Controllers & $scope",
        duration: "30 min",
        focus: "Wire controllers to the view and keep data reactive.",
        activity: "Build a scoreboard for a retro arcade cabinet.",
      },
      {
        title: "Two-Way Data Binding",
        duration: "40 min",
        focus: "Master ng-model, ng-bind, and how digest cycles keep the UI fresh.",
        activity: "Create a snack voting booth for your study group.",
      },
    ],
  },
  {
    id: "custom",
    title: "Custom Directives & Components",
    description:
      "Unlock reusability superpowers with directives, filters, and component-style syntax.",
    conceptTag: "Reusable UI",
    color: "from-amber-400 to-orange-600",
    lessons: [
      {
        title: "Directive Anatomy",
        duration: "35 min",
        focus: "Understand scopes, templates, and the link function.",
        activity: "Assemble a reusable rating widget for choosing movie night favorites.",
      },
      {
        title: "Filters & Pipes",
        duration: "20 min",
        focus: "Format dates, currency, and text without breaking a sweat.",
        activity: "Polish a leaderboard with shiny formatted scores.",
      },
      {
        title: "Component Helper Syntax",
        duration: "30 min",
        focus: "Use directive definitions to mimic modern component APIs.",
        activity: "Create a playful profile card generator for teammates.",
      },
    ],
  },
  {
    id: "ship",
    title: "Ship a Playful AngularJS App",
    description:
      "Glue everything together with routing, services, and build tooling for production.",
    conceptTag: "From build to deploy",
    color: "from-fuchsia-400 to-purple-600",
    lessons: [
      {
        title: "Routing with ngRoute",
        duration: "35 min",
        focus: "Swap views with hash-based routing and friendly URLs.",
        activity: "Design a comic-style choose-your-own-adventure flow.",
      },
      {
        title: "Services & $http",
        duration: "30 min",
        focus: "Share data and fetch APIs using Angular factories and services.",
        activity: "Serve a mock leaderboard powered by a JSON file.",
      },
      {
        title: "Build & Deploy",
        duration: "25 min",
        focus: "Bundle, minify, and host with modern tooling for an old-school framework.",
        activity: "Publish the finished app and share a celebratory GIF.",
      },
    ],
  },
];
