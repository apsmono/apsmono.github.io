# apsmono.github.io

My personal portfolio — the public front door at **[apsmono.com](https://apsmono.com)**.

This is the GitHub Pages **user site** (repo name = `apsmono.github.io`), served on the apex
custom domain `apsmono.com` via the `CNAME` file. Built with **Vite + React 19 + TypeScript**
and **Tailwind CSS v4**.

## Surfaces

The portfolio is one of three public-facing surfaces, each on its own origin:

| Surface | URL | Repo |
|---------|-----|------|
| Portfolio (this) | [apsmono.com](https://apsmono.com) | `apsmono.github.io` |
| Command center | [dashboard.apsmono.com](https://dashboard.apsmono.com) | `dashboard` |
| API | `api.apsmono.com` | backend |

The portfolio links out to the dashboard and to project source on GitHub. The dashboard is
auth-gated and intentionally not cross-linked from public pages.

## Structure

```
src/
  config/site.ts          # facts: bio, experience, projects, skills, contacts, links
  config/showcase.ts      # home page copy: headline, featured projects, short summaries
  components/
    layout/               # Navbar, Footer, ThemeProvider
    portfolio/            # Hero, Projects, AgentRun, Experience, About, Contact, ReaderView
    ui/                   # Toast
```

Content is data-driven. `src/config/site.ts` holds the full facts, used by the reader view and
PDF. `src/config/showcase.ts` holds the shorter home page copy, so update both when a fact
changes. Featured screenshots live in `public/projects/` as `-640.webp` and `-1200.webp`.
Navigation is in-page hash anchors (`#projects`, `#background`, `#about`, `#contact`); external links (e.g. the dashboard) open in a new tab.

## Run locally

```bash
npm install
npm run dev      # local dev server (http://localhost:5173)
npm run build    # tsc type-check + Vite production build → dist/
npm run preview  # preview the production build
```

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`) builds on every push to `master` and
publishes `dist/` to GitHub Pages. The `apsmono.com` custom domain and **Enforce HTTPS**
are configured in repo → Settings → Pages; the apex domain is set via `CNAME`.

## Documentation

- [`docs/ANIMATION_PLAN.md`](docs/ANIMATION_PLAN.md) — Motion design milestones, performance guardrails, and implementation phases.
- [`docs/TODO.md`](docs/TODO.md) — Feature roadmap, project catalog updates, SEO enhancements, and planned improvements.

---

Maintained by [Arif (@apsmono)](https://github.com/apsmono) · React · React Native · Firebase · growing into AI / agent engineering.
