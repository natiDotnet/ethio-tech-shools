# Engineering & Content Standards

All contributors must follow these standards when adding chapters, modifying the compiler, or extending the simulator.

---

## 1. Chapter Authoring Standard (W3Schools Format)

Every chapter in `content/chapters/` must follow this exact structure:

1. **H1 Title (Line 1)**: `# Chapter <N>: <Topic>`
2. **Short Explanation (Lines 2–6)**: A concise `> ...` blockquote (1–2 sentences) explaining *what* the feature is and *why* it exists.
3. **In This Chapter**: `## In This Chapter` with 2–5 bullet points.
4. **Core Lesson**: Short explanations paired with a minimal code example or attribute reference table.
5. **Callouts (Optional)**: Use `:::note` for platform gotchas and `:::tip` for best practices.
6. **Interactive Example (`:::tryit`)**: Include a runnable `:::tryit` block whenever the topic has visual output:
   ```markdown
   :::tryit
   title: Short Example Title
   maml: |
     <view class="card"><text>{{msg}}</text></view>
   mass: |
     .card { padding: 32rpx; background: #fff; }
   data: |
     { "msg": "Hello Macle" }
   :::
   ```

---

## 2. Multi-Course & File Naming Conventions

- **Adding a New Course**:
  1. Create `content/courses/<course-id>/chapters.json` and `content/courses/<course-id>/chapters/`.
  2. Register the course in `content/courses.json` (`id` matching `/^[a-z0-9-]+$/`, `shortTitle`, `title`, `path`).
  3. Run `npm run check` — the top navigation bar, routing (`#<course-id>/ch01`), and per-course progress bar update automatically.
- **Chapter files**: `NN-kebab-case.md` (e.g., `79-custom-behaviors.md`).
- **Chapter IDs**: `chNN` (e.g., `ch79`) registered in the course's `chapters.json`.
- **Single Source of Truth**: Never create orphan `.md` files; every file in `chapters/` must be registered in its course `chapters.json`.

---

## 3. Frontend & Security Standards

- **XSS / HTML Tag Injection**: MAML component names contain `<` and `>` (e.g., `<view>`, `<textarea>`). Any dynamic title or text inserted via `innerHTML` **must** pass through `escapeHtml()`.
- **Theming**: Use CSS custom properties (`var(--w3-*)`) in `site/css/w3schools.css` so both Light and Dark modes work automatically.
- **Responsive Units**: In `:::tryit` MASS examples, `1rpx` is simulated as `0.5px` (`750rpx = 375px` standard).

---

## 4. Mobile & Responsive Design Standards

All UI additions and page layouts must support both desktop (`> 900px`), tablet (`<= 900px`), and mobile (`<= 600px`) viewports without horizontal page overflow:

- **Zero Horizontal Overflow**: `body` uses `overflow-x: hidden` on mobile; tables and code blocks must scroll internally inside `.w3-responsive` and `.w3-code`.
- **Breakpoints**:
  - `<= 900px` (Tablet / Mobile): Sidebar collapses into a slide-out drawer (`width: min(82vw, 300px)`) with a clickable `.sidebar-backdrop` overlay; the Try-It modal switches to a full-screen vertical split (`42%` editor / `58%` preview) with a fluid `.phone-frame`.
  - `<= 600px` (Small Phone): Header controls compact cleanly, `.main-content` spans full viewport width (`100vw`), and `.nav-buttons` wrap with `Previous` / `Next` side-by-side and `Mark Complete` full-width below.
- **Touch & Tap Targets**: Interactive drawer toggles and mobile buttons must remain easily tappable (`>= 38px`) and close the drawer automatically when a chapter is selected or the backdrop is tapped.

---

## 5. Definition of Done (PR Checklist)

Before committing any change, run:

```bash
npm run check
```

This runs `npm run build && npm run validate` and **must exit with code `0`** (zero errors, zero unbalanced `:::tryit` blocks, valid JSON in all `data:` blocks, and all chapters conforming to the W3Schools standard).
