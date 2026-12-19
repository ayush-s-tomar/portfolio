# Ayush Singh Tomar — Portfolio

[![CI](https://github.com/ayush-s-tomar/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/ayush-s-tomar/portfolio/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/demo-live-29f6c6?style=flat-square)](https://ayush-s-tomar.vercel.app)
[![License](https://img.shields.io/badge/license-all_rights_reserved-orange?style=flat-square)](#license)

### [ayush-s-tomar.vercel.app](https://ayush-s-tomar.vercel.app)

A dark, glassmorphic portfolio for an AI Agent & RAG Developer, built to show shipped work and measured results rather than list skills. Every project card links to a live deployment, and every number on the page comes from an eval I ran, with its limits stated next to it.

![Ayush Singh Tomar, AI Agent and RAG Developer. LoRA verdict accuracy 17.7% to 88.5%, RAG LLM-judge score 9.3 out of 10, 45 tests in CI.](public/og.png)

**Where to look first:** the Evidence section, then the Pipeline explorer, then type `evals` or `bugs` into the Ask terminal.

## What is on the page

| Section | What it shows |
|---|---|
| Hero | Positioning in one line, a lightweight animated canvas agent graph on screens 768px and wider, and an animated agent-trace card on wide screens (plan, search, reflect, loop, report) |
| Results strip | Four headline results: LoRA verdict accuracy, score error, LLM-judge score, unit tests |
| Projects | Shipped work, each with code and a live demo |
| Evidence | Before/after eval results: LoRA verdict accuracy 17.7% to 88.5%, score error 32.03 to 5.39 points, LLM-judge score 7.1 to 9.3 over six runs, with the run-to-run noise stated |
| Pipeline explorer | Click through AskMyDocs stage by stage: what broke, the fix, the result |
| Incidents | Real production bugs and how they were found |
| Ask terminal | Type commands like `evals` or `project askmydocs`; answers come from the site's own data, with no backend |
| Recruiter brief | One-screen summary with a copy button |
| Stack, About, Contact | Skills, background, and ways to reach me |

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS v4 |
| Motion | Framer Motion, native Canvas 2D agent graph |
| Fonts | Inter, Space Grotesk, JetBrains Mono, self-hosted via Fontsource |
| Quality | oxlint, GitHub Actions, Dependabot |
| Analytics | Vercel Web Analytics |
| Deploy | Vercel |

## Development

Requires Node 20.19+.

```bash
npm install
npm run dev          # http://localhost:5173
npm run lint         # oxlint
npm test             # component interaction and metric consistency tests
npm run build        # output in dist/
npm run preview      # serve the production build
npm run check-links  # verify every project URL in src/data.js
```

Project content lives in `src/data.js`. Evaluation figures are defined once in `src/results.js` and reused by the cards, results strip, evidence, pipeline and terminal. Tests check that the static README and HTML metadata stay aligned with those figures.

## Project structure

```
src/
  data.js                         project content and skills
  components/
    Hero, AgentGraph, AgentTrace  hero, lightweight canvas graph, animated trace card
  results.js                       canonical evaluation figures
    ProofStrip, Evidence          headline results and the eval write-ups
    Projects, ProjectCard         project cards
    PipelineExplorer              AskMyDocs stage-by-stage walkthrough
    ShippingLog                   incident log
    Terminal, Brief               ask terminal, recruiter brief
    Nav, CommandPalette           navigation and the Ctrl/Cmd+K palette
    About, Skills, Contact        about, stack and contact sections
    ScrollProgress, GithubIcon
scripts/
  check-links.mjs                 weekly link check of the URLs in data.js
  og-card.html                    source of the 1200x630 share card (public/og.png)
vercel.json                       security headers, CSP, long-lived asset caching
.github/                          CI, link-check workflow, Dependabot config
```

## Security and quality

- **CI on every push:** interaction tests, lint, build, and an `npm audit` of production dependencies.
- **Weekly link check** of every project URL, because the demos run on free tiers that sleep or move.
- **Dependabot** runs weekly. React packages are grouped for coordinated updates.
- **Headers:** `vercel.json` sets an enforced Content-Security-Policy, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and `Cross-Origin-Opener-Policy`. Vercel adds HSTS. Hashed assets are cached immutably.
- **Self-hosted fonts:** no third-party font requests, and the CSP allows none.
- **Branch protection:** `main` cannot be deleted or force-pushed.
- **Reporting:** see [SECURITY.md](SECURITY.md) or `/.well-known/security.txt`.

## Notes

- **Performance:** the canvas graph is its own lazy-loaded chunk. It mounts only once the browser is idle, is skipped on screens narrower than 768px and on data-saver connections, and pauses while scrolled out of view.
- **Accessibility:** with `prefers-reduced-motion` set, the graph renders as a single static frame and entrance animations are disabled. There is a skip link, and the command palette supports full keyboard navigation.
- **No backend:** fully static, deployed as a single Vite build.
- **Resilience:** the decorative graph sits behind an error boundary, so a browser without a 2D canvas still gets the full page. A `<noscript>` fallback carries the name, role, key results and links for visitors and crawlers without JavaScript.
- **Project links are third-party free-tier deployments** (Streamlit Cloud, Render, Vercel). They sleep or move independently of this site. The link check catches dead URLs but not apps that load and then fail on first use, so click through each demo before sharing the site.

## License

All rights reserved. This repository is public for portfolio and review purposes only. The code, project write-ups, testimonial content, bio, and design may not be copied, redistributed, or reused without permission.

---

Built by [Ayush Singh Tomar](https://github.com/ayush-s-tomar) · [LinkedIn](https://www.linkedin.com/in/ayushsinghtomar) · [Dev.to](https://dev.to/ayushsinghtomar)
