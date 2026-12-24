import type { FeaturedProject, RunStep } from "@/types";

/**
 * Home page copy for the "Proof first" design: short, scannable versions of
 * the facts in site.ts. The reader view and PDF still use the full text there.
 */
export const showcase = {
  headline: "I make fragile, production-critical systems trustworthy.",
  intro:
    "Arif Eko Pramono, product engineer. Nearly four years on a two-sided travel marketplace across web, iOS, Android and its Firebase backend. Now building AI agents that stay inside a budget.",

  /** `name` must match a project in site.ts; links come from there. */
  featured: [
    {
      name: "Tower Planner",
      summary: "A strategy and progression dashboard for The Tower, with sync across devices.",
      facts: ["Reads pasted battle reports", "Row-level security and a SQL schema test suite"],
      image: "/projects/tower-planner",
      imageAlt: "Tower Planner research queue with ranked upgrades",
    },
    {
      name: "Sort Visualizer",
      summary: "Six sorting algorithms you can play forward, backward, or one step at a time.",
      facts: ["Every step is reversible", "Full keyboard navigation"],
      image: "/projects/sort-visualizer",
      imageAlt: "Sort Visualizer partway through a merge sort",
    },
    {
      name: "Interactive Course Platform",
      summary: "Open lessons in mathematics and computer science, in Bahasa Indonesia and English.",
      facts: ["Static pages, no account needed", "Practice tests and search in the browser"],
      image: "/projects/course-platform",
      imageAlt: "Course platform home page in English",
    },
  ] satisfies FeaturedProject[],

  agent: {
    name: "Intel Digest",
    summary:
      "An autonomous research agent that emails a weekly competitor brief. Working build, not yet launched.",
    facts: ["Under $0.40 per digest in live runs", "Stops itself when it reaches its budget"],
    steps: [
      { name: "Scheduler", note: "Finds clients due today" },
      { name: "Run lock", note: "One run per client per week" },
      { name: "Budget", note: "Token and tool-call caps" },
      { name: "Agent", note: "Search, fetch, synthesize" },
      { name: "Email", note: "Done only after the send succeeds" },
    ] satisfies RunStep[],
  },

  experience: {
    title: "Nearly four years at GetGoing",
    summary:
      "React Specialist, September 2022 to July 2026. One of about four engineers, remote. The traveler app holds 4.8 stars on Google Play.",
    wins: [
      {
        area: "Publishing",
        detail:
          "Built a pre-publish validator and migrated live itinerary data with server-side backfill, ending silent data loss.",
      },
      {
        area: "Money",
        detail: "Fixed race conditions in the user wallet that affected real balances.",
      },
      {
        area: "Backend",
        detail:
          "Helped split a Next.js monorepo into a deploy-isolated functions repo across 10 domain codebases.",
      },
      {
        area: "Mobile",
        detail:
          "Core contributor to the traveler app: trip planner, booking, chat, maps and Xendit payments.",
      },
    ],
  },

  about: {
    title: "Small teams, whole features",
    body: "I work best on a small, fast-moving team where I can own a feature end to end, from a designer's specs to the backend that powers it. I studied Business Mathematics at HTW Berlin.",
    skills:
      "Day to day I use React, React Native, TypeScript, Next.js, Firebase, Node.js and PostgreSQL, and CrewAI for agents.",
  },
};
