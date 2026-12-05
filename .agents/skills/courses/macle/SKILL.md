---
name: macle-course-author
description: Course-specific authoring rules for Macle courses (macle-dsl and macle-h5) on EthioTech Schools, including MAML/MASS/SJS/ma.* conventions and :::tryit simulator tags.
---

# Macle Course Authoring Skill (`macle-dsl` & `macle-h5`)

Use this alongside the general [`ethiotech-chapter-author`](../../ethiotech-chapter-author/SKILL.md) skill when writing chapters for Macle courses.

## Domain-Specific Conventions

- **Web-to-Macle Analogies**: Compare new concepts to familiar web terms when helpful (e.g., *"`<view>` is Macle's equivalent of HTML's `<div>`"*).
- **4-File Page Rule**: Remind beginners when relevant that Macle pages use matching `.maml`, `.mass`, `.js`, and `.json` filenames.
- **Responsive Units**: In MASS examples, use `rpx` (`750rpx` = full screen width; `2rpx = 1px` on a 375px screen).
- **State Updates**: Always show `this.setData({ ... })` rather than direct `this.data` mutation.

## Macle `:::tryit` Live Lab Rules

When adding an interactive `:::tryit` block for `macle-dsl`:

```markdown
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
  { "greeting": "Hello Macle!" }
:::
```

- `data: |` **must** be valid JSON (`{}` if no state is needed).
- Indent `maml:`, `mass:`, and `data:` bodies by 2 spaces.
- Supported simulator tags: `<view>`, `<text>`, `<button>`, `<image>`, `<input>`, `<textarea>`, `<icon>`, `<progress>`, `<switch>`, `<scroll-view>`, `<swiper>`, `<swiper-item>`, `<navigator>`, `<block>`.
- Supported simulator directives: `{{ }}`, `ma:if`, `ma:for`, `bindtap` (`increment`, `showDemoToast`, `pick`).
