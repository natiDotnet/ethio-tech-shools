# AGENTS.md — AI Agent & Developer Operating Guide

This file defines the mandatory rules, project boundaries, and workflows for **both human developers and AI coding agents** working in `EthioTech Schools`.

---

## 1. Repository Map & Ownership

| Path | Role | Edit Policy |
| :--- | :--- | :--- |
| `content/courses.json` | Master catalog of all courses/tracks | **Edit directly** to register/order courses |
| `content/courses/<id>/chapters.json` | Module & chapter manifest per course | **Edit directly** to add/reorder chapters |
| `content/courses/<id>/chapters/*.md` | Source Markdown lessons (`NN-slug.md`) | **Edit directly** for lesson prose & `:::tryit` |
| `build.js` | Static compiler (Markdown -> Bundle + SSG + SEO/GEO) | **Edit carefully**; keep zero-dependency Node.js |
| `serve.js` | Zero-dependency HTTP static server | **Edit carefully**; preserve MIME types & path guard |
| `scripts/validate.js` | Automated schema, content, security & SEO gate | **Extend** when adding new standards |
| `site/index.html` | Main SPA shell & Interactive Live Lab modal | **Edit directly** for shell/meta changes |
| `site/css/ethiotech.css` | Brand design tokens (`--et-*`) & responsive rules | **Edit directly**; preserve Light/Dark + mobile |
| `site/js/app.js` | Client router, sidebar, Live Lab, TOC rail | **Edit directly**; always use `escapeHtml()` |
| `site/js/tutorial-data.js` | Compiled multi-course JS bundle | **GENERATED — DO NOT EDIT** |
| `site/courses/<id>/*.html` | Pre-rendered SEO/GEO HTML pages | **GENERATED — DO NOT EDIT** |
| `site/llms.txt`, `site/llms-full.txt` | AI agent / GEO knowledge exports | **GENERATED — DO NOT EDIT** |
| `site/sitemap.xml`, `site/robots.txt` | Search crawler index & directives | **GENERATED — DO NOT EDIT** |

---

## 2. Hard Invariants (Never Violate)

1. **Zero External Dependencies**: Do not add `npm` runtime dependencies or external CDN scripts unless explicitly approved. Everything must run on plain Node.js (`>=18`) and vanilla browser ES6+.
2. **Never Edit Generated Files**: Always edit `content/` and run `npm run build` to regenerate `tutorial-data.js`, `site/courses/`, `llms.txt`, `llms-full.txt`, `sitemap.xml`, and `robots.txt`.
3. **HTML Escaping & XSS**: Course and chapter titles contain raw `<tag>` names (e.g., `<view>`, `<textarea>`). Every dynamic string inserted into `innerHTML` **must** pass through `escapeHtml()`.
4. **Chapter Anatomy**: Every `.md` chapter must start with `# Chapter ...` on line 1 and a `> ...` short explanation blockquote within lines 2–6 (used for `<meta name="description">` and `llms.txt`).
5. **Responsive & Theme Parity**: All UI changes must use `var(--et-*)` tokens (supporting both Light and Dark mode) and have zero horizontal overflow at `<= 900px` and `<= 600px`.

---

## 3. Common Agent Workflows

### Add a Chapter to an Existing Course
1. Read and follow the general chapter authoring skill at `.agents/skills/ethiotech-chapter-author/SKILL.md`.
2. If a course-specific skill exists in `.agents/skills/courses/<course-or-family>/SKILL.md` (e.g. `.agents/skills/courses/macle/SKILL.md`), follow its domain rules as well.
3. Create `content/courses/<courseId>/chapters/NN-kebab-case.md` following `STANDARDS.md`.
4. Register `{ "id": "chNN", "title": "...", "file": "NN-kebab-case.md" }` in `content/courses/<courseId>/chapters.json`.
5. Run `npm run check` and verify exit code `0`.

### Add a New Course
1. Create `content/courses/<courseId>/chapters.json` and `content/courses/<courseId>/chapters/`.
2. *(Optional)* Add a course-specific skill at `.agents/skills/courses/<courseId>/SKILL.md` for domain-specific syntax or lab rules.
3. Register the course in `content/courses.json`.
4. Run `npm run check` and verify exit code `0`.

---

## 4. Mandatory Verification Gate

Before concluding any task or creating a commit, always run:

```bash
npm run check
```

This executes `node build.js && node scripts/validate.js` and must pass with **0 errors**.
