# System Architecture

## 1. Architectural Principles

1. **Zero-Dependency Portability**: Runs on plain Node.js (`>=18`) and vanilla browser ES6+ with zero `npm install` or bundler lock-in.
2. **Content-as-Code**: All lessons are authored in clean Markdown (`content/chapters/*.md`) and indexed by `content/chapters.json`.
3. **Static Compilation**: `build.js` compiles Markdown + custom directives (`:::tryit`, `:::note`, `:::tip`) into a single pre-rendered bundle (`site/js/tutorial-data.js`).
4. **Client-Side Dual-Thread Simulation**: `site/js/app.js` simulates Macle's Rendering Layer (MAML + MASS `rpx` scaling) and Logic Layer (`Page.data` + `bindtap` events) directly in the browser.

---

## 2. Data Flow (Multi-Course + SSG/GEO)

```text
content/courses.json + content/courses/<course-id>/{chapters.json, chapters/*.md}
        │
        ▼  (npm run build -> build.js)
        ├── site/js/tutorial-data.js               (SPA multi-course bundle)
        ├── site/courses/<courseId>/<chId>.html    (Static SEO pages + JSON-LD)
        └── site/{llms.txt, llms-full.txt, sitemap.xml, robots.txt}
        │
        ▼  (served by serve.js -> site/index.html)
site/js/app.js
   ├── Hash Router (#<courseId>/<chapterId>, e.g. #macle-dsl/ch01)
   ├── Dynamic Course Track Pills (#topnav) & Per-Course Progress
   ├── Sidebar + Search Filter (escaped via escapeHtml)
   ├── Sticky "On This Page" TOC Rail (> 1260px)
   └── EthioTech Live Lab Simulator
          ├── MAML Parser (ma:if, ma:for, {{expr}}, component mapping)
          ├── MASS Transformer (750rpx -> 375px => 1rpx = 0.5px)
          └── Event Bridge (bindtap -> setData / ma.showToast simulation)
```

---

## 3. Boundaries & Generated Artifacts

| Path | Ownership | Rule |
| :--- | :--- | :--- |
| `content/courses.json` | Authors / Tech Lead | Master catalog of courses and default track |
| `content/courses/<id>/chapters.json` | Authors / Tech Lead | Controls module grouping, sidebar labels, and route IDs |
| `content/courses/<id>/chapters/*.md` | Authors | Source of truth for lesson prose, tables, and `:::tryit` blocks |
| `site/js/tutorial-data.js` | **Generated** | Never edit by hand; regenerate via `npm run build` |
| `site/courses/<id>/*.html` | **Generated** | Never edit by hand; regenerate via `npm run build` |
| `site/{llms.txt,llms-full.txt,sitemap.xml,robots.txt}` | **Generated** | Never edit by hand; regenerate via `npm run build` |
| `site/js/app.js` | Frontend Engineers | Must sanitize all dynamic HTML strings with `escapeHtml()` |
