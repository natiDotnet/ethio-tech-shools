# Chapter 2: Project Structure

> Every Macle mini-program follows a strict folder layout: global config files sit at the root, and each page is a matching 4-file unit (.maml, .mass, .js, .json).

## In This Chapter
* Root Project Files
* The 4-File Page Unit (`.maml`, `.mass`, `.js`, `.json`)

## Root Directory
```text
/
├── project.config.json   # Project metadata & AppID (required)
├── app.json              # Global pages, window & tabBar (required)
├── app.js                # Global App() lifecycle (required)
├── app.mass              # Global styles (optional)
├── sitemap.json          # Indexing rules (required)
└── pages/index/
    ├── index.maml        # Page markup
    ├── index.mass        # Page styles
    ├── index.js          # Page logic
    └── index.json        # Page config
```

:::note
**NOTE:** All four files of a page (`.maml`, `.mass`, `.js`, `.json`) must share the exact same path and filename.
:::

:::tryit
title: 4-File Page Unit
maml: |
  <view class="list">
    <view class="item"><text class="badge">MAML</text><text>index.maml — Structure</text></view>
    <view class="item"><text class="badge">MASS</text><text>index.mass — Styles</text></view>
    <view class="item"><text class="badge">JS</text><text>index.js — Logic</text></view>
    <view class="item"><text class="badge">JSON</text><text>index.json — Config</text></view>
  </view>
mass: |
  .list { padding: 12px; }
  .item { display: flex; align-items: center; padding: 10px; margin-bottom: 8px; background: #fff; border-radius: 6px; border: 1px solid #ddd; font-size: 14px; }
  .badge { background: #04AA6D; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; margin-right: 10px; }
data: |
  {}
:::
