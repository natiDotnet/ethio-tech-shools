---
name: ethiotech-chapter-author
description: Write beginner-friendly, one-topic-per-chapter tutorial lessons for EthioTech Schools following the Macle tutorial structure (short explanation, In This Chapter, minimal code/table, NOTE/TIP callouts, and interactive Live Lab :::tryit blocks). Use when creating or editing course chapters in content/courses/.
---

# EthioTech Schools — Chapter Authoring Skill

Use this skill whenever creating or updating tutorial chapters in `content/courses/<courseId>/chapters/`.

## Core Writing Philosophy

1. **One Topic Per Chapter**: Cover a single tag, directive, config key, or API group per chapter (e.g., `<view>` in one chapter, `<scroll-view>` Vertical in another).
2. **Beginner-Friendly & Plain Language**: Assume zero prior platform knowledge. Explain new concepts with simple analogies (e.g., *"`<view>` is Macle's equivalent of HTML's `<div>`"*).
3. **Short, Clean & Scannable**: Target **30–60 lines** per chapter. Replace long paragraphs with short bullet points, compact tables, and minimal runnable code snippets.
4. **Show, Don't Just Tell**: Prefer a 5-line runnable example over 3 paragraphs of prose. Include a `:::tryit` Live Lab block for every visual or interactive topic.

---

## Mandatory 7-Part Chapter Template

Follow this exact structure derived from the 78-chapter Macle DSL curriculum:

```markdown
# Chapter <N>: <Concise Topic Title>

> <1–2 sentence plain-English explanation of WHAT this feature is and WHY it exists. Keep it ~120–160 characters because build.js uses it for SEO <meta name="description"> and llms.txt.>

## In This Chapter

* <Subtopic 1>
* <Subtopic 2>
* <Subtopic 3>

---

## <Core Concept Heading>

<1–2 short intro sentences, followed by a minimal code snippet OR a compact 2–4 column table.>

```maml
<!-- Minimal, self-contained example -->
```

:::note
**NOTE:** <Optional critical platform rule or common beginner gotcha.>
:::

:::tryit
title: <Short Descriptive Lab Title>
maml: |
  <view class="card">
    <text class="title">{{greeting}}</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .title { font-weight: bold; color: #0B6E4F; }
data: |
  { "greeting": "Hello EthioTech!" }
:::
```

---

## Authoring Rules & Guardrails

1. **Line 1 Must Be H1**: `# Chapter <N>: <Topic>` (or `# Appendix ...`).
2. **Top Summary Required (Lines 2–6)**: Must start with `> `. Never use backticks excessively in the summary; keep it readable as plain text.
3. **Compact Tables**: Keep attribute/API tables to 2–4 columns (`Property | Type | Description` or `Web | Macle | Purpose`) and 3–6 rows max.
4. **Valid `:::tryit` Blocks**:
   - Always close `:::tryit`, `:::note`, and `:::tip` with `:::` on its own line.
   - `data: |` **must** be valid JSON (use `{}` if no state is needed).
   - Indent `maml:`, `mass:`, and `data:` bodies by exactly 2 spaces.
   - Use only simulator-supported tags (`<view>`, `<text>`, `<button>`, `<image>`, `<input>`, `<textarea>`, `<icon>`, `<progress>`, `<switch>`, `<scroll-view>`, `<swiper>`, `<swiper-item>`, `<navigator>`, `<block>`) and directives (`{{ }}`, `ma:if`, `ma:for`, `bindtap`).
5. **File Naming & Registration**:
   - Save as `content/courses/<courseId>/chapters/NN-kebab-case.md`.
   - Register `{ "id": "chNN", "title": "NN. Short Sidebar Title", "file": "NN-kebab-case.md" }` in `content/courses/<courseId>/chapters.json`.

---

## Verification

After writing or editing any chapter, always run:

```bash
npm run check
```

Verify that `build.js` compiles cleanly and `scripts/validate.js` exits with `0`.
