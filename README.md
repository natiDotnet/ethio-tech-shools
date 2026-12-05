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
│   ├── courses/               # Generated static SEO/GEO HTML pages (DO NOT EDIT)
│   ├── llms.txt & llms-full.txt # Generated AI Agent / GEO knowledge exports
│   ├── sitemap.xml & robots.txt # Generated crawler & AI bot index
│   └── js/
│       ├── app.js             # Router, sidebar renderer, TOC rail, Live Lab simulator
│       └── tutorial-data.js   # Generated bundle (DO NOT EDIT MANUALLY)
├── scripts/
│   ├── validate.js            # Automated schema, content, security & SEO/GEO gate
│   └── bootstrap/             # Archived one-time curriculum generation scripts
├── build.js                   # Static Markdown -> JS bundle + SSG + SEO/GEO compiler
├── serve.js                   # Zero-dependency Node.js HTTP static server
├── package.json               # Standardized npm scripts
├── AGENTS.md                  # Mandatory operating guide for AI agents & developers
├── ARCHITECTURE.md            # System architecture & simulator design
└── STANDARDS.md               # Authoring, coding, security, SEO/GEO & PR standards
```

---

## Key Documentation

- [AGENTS.md](AGENTS.md) — Operating rules, invariants, and workflows for AI coding agents & developers.
- [ARCHITECTURE.md](ARCHITECTURE.md) — Build pipeline, SPA runtime, SSG/GEO outputs, and simulator design.
- [STANDARDS.md](STANDARDS.md) — Mandatory rules for adding courses/chapters, JSDoc, responsive design, SEO/GEO, and Definition of Done.
