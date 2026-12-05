---
name: ethiotech-chapter-author
description: General, topic-agnostic guide for writing beginner-friendly, one-topic-per-chapter tutorial lessons for EthioTech Schools (short explanation, In This Chapter, minimal code/table, NOTE/TIP callouts, and optional interactive lab). Use for any course in content/courses/.
---

# EthioTech Schools — General Chapter Authoring Skill

Use this skill when creating or updating tutorial chapters for **any course** in `content/courses/<courseId>/chapters/`.

> **Course-Specific Rules:** If the target course has its own skill under `.agents/skills/courses/<courseId>/SKILL.md` (or a shared family like `.agents/skills/courses/macle/SKILL.md`), read that skill as well for domain-specific syntax and interactive lab rules.

---

## Core Writing Philosophy (Topic-Agnostic)

1. **One Topic Per Chapter**: Focus on a single concept, keyword, component, command, or API per chapter. Never bundle unrelated topics together.
2. **Beginner-Friendly & Plain Language**: Assume zero prior domain experience. Introduce new concepts using everyday analogies and plain English.
3. **Short, Clean & Scannable**: Target **30–60 lines** per chapter. Prefer bullet points, compact 2–4 column tables, and minimal runnable code over long paragraphs.
4. **Show, Don't Just Tell**: A 5-line runnable example teaches faster than 3 paragraphs of theory. Add an interactive lab (`:::tryit`) whenever the platform supports live preview for that topic.

---

## Mandatory 7-Part Chapter Template

```markdown
# Chapter <N>: <Concise Topic Title>

> <1–2 sentence plain-English explanation of WHAT this feature is and WHY it matters. Keep it ~120–160 characters because build.js uses it for SEO <meta name="description"> and llms.txt.>

## In This Chapter

* <Subtopic 1>
* <Subtopic 2>
* <Subtopic 3>

---

## <Core Concept Heading>

<1–2 short intro sentences, followed by a minimal code block OR a compact 2–4 column reference table.>

```text
# Minimal, self-contained example in the course's language
```

:::note
**NOTE:** <Optional important rule or common beginner gotcha.>
:::

:::tip
**TIP:** <Optional shortcut or best practice.>
:::
```

---

## General Formatting & Validation Rules

1. **Line 1 Must Be H1**: `# Chapter <N>: <Topic>` (or `# Appendix ...`).
2. **Top Summary Required (Lines 2–6)**: Must start with `> `. Keep it clear, concise, and free of heavy markdown formatting so it reads cleanly in search snippets and `llms.txt`.
3. **Compact Tables**: Limit tables to 2–4 columns and 3–7 rows so they remain readable on mobile screens.
4. **Directive Fences**: Always close `:::note`, `:::tip`, and `:::tryit` blocks with `:::` on its own line.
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
