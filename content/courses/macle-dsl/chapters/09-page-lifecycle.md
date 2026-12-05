# Chapter 9: `Page()` Lifecycle Hooks

> Every page `.js` file uses `Page()` to register lifecycle hooks (`onLoad`, `onShow`, `onReady`, `onHide`, `onUnload`) that run as the user opens, views, or leaves the page.

## In This Chapter
* `onLoad`, `onShow`, `onReady`, `onHide`, `onUnload`

## Lifecycle Execution Order
```javascript
Page({
  data: { status: "ready" },
  onLoad(options) { /* 1. Page created; read query options */ },
  onShow()        { /* 2. Page visible */ },
  onReady()       { /* 3. Initial render complete */ },
  onHide()        { /* 4. Navigated away or backgrounded */ },
  onUnload()      { /* 5. Page closed/destroyed */ }
});
```

:::tryit
title: Page Lifecycle Summary
maml: |
  <view class="card">
    <text class="h">Page() Hooks</text>
    <text class="row">onLoad(options) &rarr; Runs once</text>
    <text class="row">onShow() &rarr; Every time visible</text>
    <text class="row">onReady() &rarr; First render done</text>
    <text class="row">onHide() / onUnload() &rarr; Leave / Close</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .h { display: block; font-weight: bold; color: #04AA6D; margin-bottom: 8px; }
  .row { display: block; padding: 6px 0; border-bottom: 1px solid #eee; font-size: 13px; }
data: |
  {}
:::
