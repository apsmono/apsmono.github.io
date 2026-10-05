# Portfolio Roadmap & TODO List

This document tracks upcoming features, improvements, and content enhancements for **[apsmono.com](https://apsmono.com)** (`apsmono.github.io`).

---

## 🎯 High Priority (Immediate Value)

### 1. Project Showcase & Content Sync
- [x] **Add new recent repositories to `siteConfig.projects` in [`src/config/site.ts`](../src/config/site.ts)**:
  - **Sort Visualizer**: Interactive sorting algorithm visualizer with reversible time-travel step controls, time/space complexity analysis, and accessibility annotations.
  - **Online Math & Probability Platform (`course`)**: MDX-driven localized educational platform with interactive practice tests and mathematical problem solvers.
  - **Tower Planner**: Account-synced tracking and planning tool.
- [x] **Audit & update project tags and icons**:
  - Added unified stack tags (`React`, `TypeScript`, `Tailwind CSS`, `Next.js`, `MDX`, `Zustand`, `Vite`, `Algorithms`).
  - Mapped clean, tree-shakeable Lucide icons via `src/lib/icons.ts`.
- [x] **Resume PDF link / export**:
  - Verified navbar reader/print view (`ReaderView.tsx` with print styles and `window.print()` CV export).

### 2. Design, Branding & Content Audit
- [x] **Remove color palette picker in production**:
  - Replaced multi-palette selector with a sleek, dedicated Theme Mode toggle (Light / Dark / System).
- [x] **Use `aps Paper & Ink` as the default color in production**:
  - Locked `aps Paper & Ink` (`#F5F4EF` / `#16150F`, accent `#2F6BFF`) as the default brand identity.
- [x] **Review color across UI/UX**:
  - Audited contrast, borders, card backgrounds, hover states, and accent highlights across light and dark modes for 100% token consistency.
- [x] **Audit & update skills list**:
  - Updated `siteConfig.skills` with current proficiencies (`React`, `React Native`, `TypeScript`, `Next.js`, `Tailwind CSS`, `Firebase & Firestore`, `Cloud Functions v2`, `Node.js`, `PostgreSQL & SQL`, `AI Agents & CrewAI`, `Zustand & State`, `Vitest & Testing`, `Vite`, `Git & CI/CD`, `Linux & Shell`). Docker and Python/FastAPI left off the grid to match the CV (Python is basic; Docker is not daily use).

---

## ⚡ Medium Priority (UX & Interactive Polish)

### 3. Micro-Interactions & Usability
- [x] **Interactive Toast / Quick Copy for Contact**:
  - Added one-click copy email button in Contact section with springy toast confirmation (`"Email copied to clipboard!"`).
- [ ] **Project Modal Enhancements**:
  - Add rich preview media (GIF / WebP recording previews or screenshots) in the expanded project detail modal.
  - Add direct links to live demo vs. source code with distinct primary/secondary styling.
- [x] **Keyboard Navigation (`Cmd+K` Quick Palette)**:
  - Added global command palette (`Cmd+K` / `Ctrl+K`) for fast navigation to sections, projects, reader view, and theme toggles.

---

## 🔍 Search Engine Optimization & Sharing (SEO & Social)

### 4. Metadata & Rich Results
- [x] **JSON-LD Structured Data**:
  - Added Schema.org `Person` and `WebSite` structured data in `index.html`.
- [x] **Dynamic Open Graph & Twitter Cards**:
  - Added Open Graph (`og:image`, `og:title`, `og:description`, `og:url`) and Twitter summary card tags.
- [x] **Sitemap & `robots.txt`**:
  - Created `public/robots.txt` and `public/sitemap.xml` pointing to `https://apsmono.com`.

---

## 🤖 AI & Agent Showcase

### 5. Interactive AI & Workflow Demonstrations
- [ ] **CrewAI / Agent Architecture Visualizer**:
  - Add an interactive visual flow diagram or terminal replay widget in the About or Projects section demonstrating autonomous multi-agent research loops, guardrails, and cost tracking.
- [ ] **AI Engineering Case Study**:
  - Create a dedicated write-up / modal highlight on Firebase Cloud Functions v2 + Vertex AI / Gemini integration patterns and transactional data recovery.

---

## 🛠️ Performance, Testing & Quality Assurance

### 6. Automation & Code Quality
- [ ] **Automated Test Suite**:
  - Setup `vitest` + `@testing-library/react` for testing core hooks (`useTheme`, `useActiveSection`, `useMediaQuery`) and UI components (`CountUp`, `AppearanceMenu`).
- [ ] **Lighthouse / Web Vitals CI**:
  - Add a GitHub Action or local script to audit Core Web Vitals (LCP, INP, CLS) and maintain 100/100 performance scores across all theme palettes.
- [ ] **Bundle Size Budget**:
  - Optimized Lucide icons via tree-shakeable `src/lib/icons.ts` registry, cutting bundle overhead significantly.

---

## 📝 Changelog & Status Summary

| Phase | Milestone | Status | Notes |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Baseline Polish | ✅ Completed | Static transitions, reveal animations, hover states. |
| **Phase 1** | Micro-interactions | ✅ Completed | Radial theme wipe, springy buttons, CountUp stats, active scroll spy. |
| **Phase 2** | Orchestrated Motion | ✅ Completed | Motion v12 migration, project filter pills, shared-element modal morph. |
| **Phase 3** | Signature Moments | ✅ Completed | Hero particle canvas, pinned scroll story (GetGoing), intro splash draw-on. |
| **Phase 4** | Content, Brand & Usability | ✅ Completed | Project sync, Paper & Ink lock, skills refresh, Cmd+K palette, Toast copy, SEO/JSON-LD. |
| **Phase 5** | AI Demo & Testing | ⏳ Next Up | Interactive multi-agent replay, Vitest test suite, and Lighthouse CI. |
