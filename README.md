# Ayush Singh Tomar — Portfolio

[![CI](https://github.com/ayush-s-tomar/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/ayush-s-tomar/portfolio/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/demo-live-29f6c6?style=flat-square)](https://ayush-s-tomar.vercel.app)
[![License](https://img.shields.io/badge/license-all_rights_reserved-orange?style=flat-square)](#license)

### [ayush-s-tomar.vercel.app](https://ayush-s-tomar.vercel.app)

A dark, glassmorphic portfolio for an AI Agent & RAG Developer, built to show shipped work and measured results rather than list skills. Every project card links to a live deployment, and an Evidence section puts before/after eval numbers on the page.

![Portfolio preview: dark glassmorphic hero with animated agent-graph background](public/preview.png)

## What is on the page

| Section | What it shows |
|---|---|
| Hero | Positioning in one line, a live Three.js agent graph, and an animated agent-trace card (plan, search, reflect, loop, report) |
| Projects | Shipped work, each with code and a live demo |
| Evidence | Before/after eval results: LoRA verdict accuracy 17.7% to 88.5%, score error 32.03 to 5.39 points, LLM-judge score 7.1 to 9.3 |
| Pipeline explorer | Click through AskMyDocs stage by stage: what broke, the fix, the result |
| Ask terminal | Type commands like evals or project askmydocs; answers come from the site's own data |
| Recruiter brief | One-screen summary with a copy button |
| Incidents | Real production bugs and how they were found |
| Stack, About, Contact | Skills, background, and ways to reach me |

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS v4 |
| Motion | Framer Motion, Three.js via React Three Fiber |
| Quality | oxlint, GitHub Actions (lint and build on every push, weekly link check) |
| Deploy | Vercel |

## Development

Requires Node 20.19+.

```bash
npm install
npm run dev          # http://localhost:5173
npm run lint         # oxlint
npm run build        # output in dist/
npm run preview      # serve the production build
npm run check-links  # verify every project URL in src/data.js
```

Project content lives in `src/data.js`. Eval numbers on the page live in `src/components/Evidence.jsx` and should match the repos they come from.

## Notes

* **Performance:** the 3D graph is lazy-loaded in its own chunk, mounts only when the browser is idle, is skipped on data-saver connections, runs fewer nodes on small screens, and pauses while scrolled out of view.
* **Accessibility:** with `prefers-reduced-motion` set, the graph renders as a single static frame and entrance animations are disabled. There is a skip link, and the command palette (Ctrl/Cmd + K) supports full keyboard navigation.
* **No backend:** fully static, deployed as a single Vite build.
* **Project links are third-party free-tier deployments** (Streamlit Cloud, Render, Vercel). They sleep or move independently of this site. A scheduled workflow runs `scripts/check-links.mjs` weekly to catch dead URLs. It cannot catch apps that load but fail on first use, so click through each demo before sharing the site.

## License

All rights reserved. This repository is public for portfolio and review purposes only. The code, project write-ups, testimonial content, bio, and design may not be copied, redistributed, or reused without permission.

---

Built by [Ayush Singh Tomar](https://github.com/ayush-s-tomar) · [LinkedIn](https://www.linkedin.com/in/ayushsinghtomar) · [Dev.to](https://dev.to/ayushsinghtomar)