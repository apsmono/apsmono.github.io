import type { Project } from "@/types";

export const siteConfig = {
  name: "Arif Eko Pramono",
  tagline: "Product Engineer — React · React Native · Firebase · AI agents. Reliability-minded, growing into AI & agent engineering.",
  email: "arifekop@ymail.com",
  avatar: "https://avatars.githubusercontent.com/u/51656350?v=4",
  heroPhoto: "/photos/hero.jpg",
  aboutPhoto: "/photos/about.jpg",
  location: "Blitar, Indonesia",
  availability: "Open to AI & agent engineering work",
  roles: [
    "Product Engineer",
    "React · React Native",
    "Firebase · Node.js",
    "AI & Agent Engineering",
  ],
  stats: [
    { value: "~4 yrs", label: "Building production apps" },
    { value: "3", label: "Platforms shipped (web · iOS · Android)" },
    { value: "1", label: "Two-sided marketplace, end to end" },
  ],
  bio: [
    "I'm a product engineer based in Blitar, Indonesia. From 2022 to 2026 I built and operated a two-sided travel marketplace end to end at GetGoing — the web dashboard, the iOS/Android apps, and the Firebase Cloud Functions backend. I'm at my best making fragile, production-critical systems trustworthy: safe data migrations, hardened publish flows, transactional bug fixes, and data recovery.",
    "Lately I'm growing into AI and agent engineering — building autonomous research agents with CrewAI, with cost guardrails and idempotent scheduled runs. My daily stack is React, React Native, TypeScript, Firebase, and Node.js.",
    "I work best on a small, fast-moving team where I can own a feature end to end — translating a designer's specs into polished UI and standing behind the backend that powers it. What I'm reaching for next is AI and agent engineering: systems that run reliably in production, not just in demos.",
  ],
  education: [
    {
      school: "HTW Berlin",
      credential: "Business Mathematics (Wirtschaftsmathematik)",
      period: "2015 – 2021",
      detail:
        "Hochschule für Technik und Wirtschaft Berlin. Completed full coursework; left before the final thesis (Bachelorarbeit) — transcript available on request. Preceded by Studienkolleg (foundation year), HTW Berlin, 2014.",
    },
    {
      school: "Certifications",
      credential: "Introduction to R · Intermediate R",
      period: "",
    },
  ],
  experience: [
    {
      role: "Technical Operations Contractor",
      company: "Primax AI",
      period: "Nov 2026 – Present",
      location: "Remote",
      highlights: [],
    },
    {
      role: "React Specialist",
      company: "GetGoing (PT Gue Eksplorasi Terus)",
      period: "Sept 2022 – July 2026",
      location: "Remote",
      highlights: [
        "One of ~4 engineers on a lean product team — owned features end to end across the traveler app, the guide app, the marketing site, and the internal Travel Manager dashboard, spanning iOS, Android, and web.",
        "Core feature contributor to the GetGoing traveler app (React Native + Expo + TypeScript, 4.8★ on Google Play) — trip planner, local-guide and package booking, in-app chat, maps, Xendit payments, and a camera scan-itinerary flow.",
        "Hardened the dashboard's most fragile flows: built a pre-publish validator and error modal, migrated live itinerary data shapes (array→object) with server-side backfill, and recovered lost data via lazy migrations — eliminating silent data loss in the publish pipeline.",
        "Contributed to the Firebase Cloud Functions v2 backend (Node 22): wrote production functions for trip-planner feedback, Xendit payments, and AI generation (Gemini / Imagen / Vertex AI), and helped split a Next.js monorepo into a deploy-isolated functions repo across 10 domain codebases.",
        "Fixed transactional integrity bugs in the user wallet (runTransaction race/safety bugs affecting real balances) and built firebase-admin tooling for surgical recovery of corrupted, deeply-nested Firestore records.",
      ],
    },
  ],
  projects: [
    {
      name: "Intel Digest",
      description:
        "Autonomous CrewAI research agent that emails a weekly competitor brief. Per-run token and tool-call budgets that abort gracefully, cheap-vs-premium model routing, idempotent weekly runs via a Firestore transaction lock, and under $0.40 per digest in live runs. Working build, not yet launched.",
      tags: ["Python", "CrewAI", "Firestore", "Cloud Run", "pytest"],
      sourceUrl: "https://github.com/apsmono/mas-agentic",
      icon: "Bot",
      status: "active",
    },
    {
      name: "Tower Planner",
      description:
        "Strategy and progression dashboard for The Tower game. Smart clipboard parsing, research scoring, and cell budget forecasting, with multi-device sync on a Supabase Postgres backend — versioned migrations, row-level security, PL/pgSQL triggers, and a SQL schema test suite.",
      tags: ["React", "TypeScript", "PostgreSQL", "Supabase", "Zustand", "Vitest"],
      sourceUrl: "https://github.com/apsmono/tower-planner",
      icon: "Layers",
      status: "active",
    },
    {
      name: "Sort Visualizer",
      description:
        "Interactive sorting algorithm visualizer with invertible step-by-step playback (forward/reverse), Big-O complexity cards, live operation counters, and full keyboard navigation.",
      tags: ["React", "TypeScript", "Tailwind CSS", "Vite", "Algorithms"],
      sourceUrl: "https://github.com/apsmono/sort-visualizer",
      icon: "BarChart3",
      status: "shipped",
    },
    {
      name: "Interactive Course Platform",
      description:
        "Bilingual (Bahasa Indonesia / English) open-learning platform for mathematics and computer science with static MDX rendering, KaTeX equations, client search, and interactive practice tests.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "MDX"],
      sourceUrl: "https://github.com/apsmono/online-course",
      icon: "GraduationCap",
      status: "active",
    },
    {
      name: "Solo Leveling",
      description:
        "Central brain & command center for personal development, financial freedom, and connected-tool automation. Integrates with Notion, Google Drive, and Gmail.",
      tags: ["Python", "FastAPI", "Docker"],
      sourceUrl: "https://github.com/apsmono/solo-leveling",
      icon: "Brain",
      status: "active",
    },
    {
      name: "Wedding Invitation",
      description:
        "Digital wedding invitation for Amal & Arif — mobile-first, modern minimalist design with countdown timer, RSVP via WhatsApp, and photo gallery.",
      tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
      liveUrl: "https://apsmono.github.io/wedding-invitation/",
      sourceUrl: "https://github.com/apsmono/wedding-invitation",
      icon: "Heart",
      status: "shipped",
    },
    {
      name: "Command Center Dashboard",
      description:
        "An authenticated command center (Cmd+K palette, library stats, integration health) built on React 19 + TypeScript with Firebase Auth. Gated by Google Sign-In.",
      tags: ["React", "TypeScript", "Tailwind CSS", "Firebase"],
      sourceUrl: "https://github.com/apsmono/dashboard",
      icon: "LayoutDashboard",
      status: "active",
    },
    {
      name: "Koperasi KKS",
      description:
        "Landing page for Koperasi Konsumen Karya Tunggal Sejahtera. Static, fast, and ready for Cloudflare Pages deployment.",
      tags: ["HTML5", "CSS3", "JavaScript"],
      sourceUrl: "https://github.com/apsmono/koperasi",
      icon: "Landmark",
      status: "shipped",
    },
    {
      name: "makeICS",
      description:
        "Translate data sources into iCalendar format so you can sync them directly to your phone's calendar. Simple, scriptable, and useful.",
      tags: ["Python", "Automation"],
      sourceUrl: "https://github.com/apsmono/makeICS",
      icon: "CalendarDays",
      status: "shipped",
    },
    {
      name: "Scrapers",
      description:
        "Python automation scripts for data collection and processing. Modular scrapers with environment-based config and clean logging.",
      tags: ["Python", "Automation"],
      sourceUrl: "https://github.com/apsmono/scrapers",
      icon: "Bug",
      status: "active",
    },
  ] satisfies Project[],
  skills: [
    { name: "React", icon: "Atom" },
    { name: "React Native", icon: "Smartphone" },
    { name: "TypeScript", icon: "FileType" },
    { name: "Next.js", icon: "Globe" },
    { name: "Tailwind CSS", icon: "Wind" },
    { name: "Firebase & Firestore", icon: "Flame" },
    { name: "Cloud Functions v2", icon: "Cloud" },
    { name: "Node.js", icon: "Hexagon" },
    { name: "PostgreSQL & SQL", icon: "Database" },
    { name: "AI Agents & CrewAI", icon: "Bot" },
    { name: "Zustand & State", icon: "Cpu" },
    { name: "Vitest & Testing", icon: "FlaskConical" },
    { name: "Vite", icon: "Zap" },
    { name: "Git & CI/CD", icon: "GitBranch" },
    { name: "Linux & Shell", icon: "Terminal" },
  ],
  contacts: [
    { label: "Email", value: "arifekop@ymail.com", href: "mailto:arifekop@ymail.com", icon: "Mail" },
    { label: "GitHub", value: "@apsmono", href: "https://github.com/apsmono", icon: "Github" },
    { label: "LinkedIn", value: "in/apsmono", href: "https://www.linkedin.com/in/apsmono", icon: "Linkedin" },
    { label: "Instagram", value: "@apsmono", href: "https://instagram.com/apsmono", icon: "Instagram" },
    { label: "Threads", value: "@apsmono", href: "https://threads.net/@apsmono", icon: "AtSign" },
    { label: "Facebook", value: "apsmono", href: "https://facebook.com/apsmono", icon: "Facebook" },
  ],
};
