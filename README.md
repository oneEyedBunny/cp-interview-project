# CivicPlus — Embedded AI Engineer Take-Home Project

![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-black?logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?logo=vercel&logoColor=white)

Prepared for the CivicPlus hiring team for the **Embedded AI Engineer (G&A)** role.

Built as an interactive site instead of a static document, because exploring ideas is more fun that way.

🔗 **Live site:** [cp-interview-project.vercel.app](https://cp-interview-project.vercel.app/)
🔗 **LinkedIn:** [linkedin.com/in/allyson-short](https://www.linkedin.com/in/allyson-short/)

## What's here

An interactive walkthrough of the 3-phase take-home brief:

- **Phase 1 — Ranked Opportunities** — 5 AI automation opportunities for G&A,
  stack-ranked by hypothetical impact, each with process, AI fit, impact
  hypothesis, and an effort/risk read.
- **Phase 2 — Solution Architectures** — architecture diagrams for 2 of the
  5 opportunities: data sources, orchestration, human-in-the-loop
  checkpoints, downstream systems.
- **Phase 3 — n8n Mock Flow** — a working mock automation built in n8n,
  screenshot + JSON export.
- **Evaluation Metrics** — the Effort/Risk rating criteria and the Impact
  Hypothesis calculation, kept together since they're the lens the other
  three phases are read through.

See [`docs/build-plan.md`](docs/build-plan.md) for the full design and
architecture writeup.

## Stack

React + TypeScript (strict) + Vite, CSS Modules with a shared design-token
system, deployed on Vercel.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build
```

---

## About the Author

<img src="docs/assets/author-photo.png" height="280" alt="Allyson Short with one of her foster dogs at training" />

Built by a former financial analyst turned AI engineer who fosters dogs in Savannah, GA.

☕ Coffee for me. Treats for the dogs. 🐾
