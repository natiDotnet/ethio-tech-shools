# EthioTech Schools (`ethiotech-schools`)

A zero-dependency, W3Schools-style interactive learning platform and live simulator for **Ethiopian Tech Developer Tutorials** (starting with Macle Native DSL and Macle H5 + JSSDK).

---

## Quick Start

```bash
# 1. Build tutorial bundle from Markdown sources
npm run build

# 2. Run automated quality & schema validation
npm run validate

# 3. Start local server (http://localhost:4000)
npm start
```

---

## Project Structure

```text
macle-w3schools/
├── content/
│   ├── courses.json               # Master catalog of all courses
│   └── courses/
│       ├── macle-dsl/             # Course 1: Macle Native DSL (78 chapters)
│       │   ├── chapters.json
│       │   └── chapters/
│       └── macle-h5/              # Course 2: Macle H5 + JSSDK
│           ├── chapters.json
│           └── chapters/
├── site/
│   ├── index.html             # SPA shell & Interactive Live Lab modal
│   ├── css/ethiotech.css      # EthioTech Schools design tokens, themes & responsive layout
│   └── js/
│       ├── app.js             # Router, sidebar renderer, MAML/MASS live simulator
│       └── tutorial-data.js   # Generated bundle (DO NOT EDIT MANUALLY)
├── scripts/
│   ├── validate.js            # Automated content, JSON & security gate
│   └── bootstrap/             # Archived one-time curriculum generation scripts
├── build.js                   # Static Markdown -> JS bundle compiler
├── serve.js                   # Zero-dependency Node.js HTTP static server
├── package.json               # Standardized npm scripts
├── ARCHITECTURE.md            # System architecture & simulator design
└── STANDARDS.md               # Authoring, coding, security & PR standards
```

---

## Key Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) — Build pipeline, SPA runtime, and MAML/MASS simulator design.
- [STANDARDS.md](STANDARDS.md) — Mandatory rules for adding chapters, styling, security, and Definition of Done.
