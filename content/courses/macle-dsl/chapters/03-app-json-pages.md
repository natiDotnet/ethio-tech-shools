# Chapter 3: `app.json` Pages

> The `pages` array in `app.json` registers every screen in your mini-program; the first path in the list automatically becomes your app’s home page.

## In This Chapter
* Page Registration
* Route Ordering & Home Page

## Registering Pages
Every page in your mini-program must be listed in the `pages` array of `app.json`. The **first** entry is the default launch page.

```json
{
  "pages": [
    "pages/index/index",
    "pages/logs/logs",
    "pages/profile/profile"
  ]
}
```

:::tip
**TIP:** Omit the file extension (`.maml`) in `pages` — Macle automatically loads `.maml`, `.mass`, `.js`, and `.json`.
:::

:::tryit
title: Registered Routes Preview
maml: |
  <view class="box">
    <text class="h">Registered Pages (app.json)</text>
    <view ma:for="{{pages}}" ma:key="*this" class="route">
      <text>{{index === 0 ? "🏠 " : "📄 "}}{{item}}</text>
    </view>
  </view>
mass: |
  .box { padding: 14px; background: #fff; border-radius: 8px; }
  .h { display: block; font-weight: bold; margin-bottom: 10px; color: #04AA6D; }
  .route { padding: 8px; border-bottom: 1px solid #eee; font-size: 13px; font-family: monospace; }
data: |
  { "pages": ["pages/index/index", "pages/logs/logs", "pages/profile/profile"] }
:::
