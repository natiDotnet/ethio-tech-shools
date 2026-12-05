# Chapter 6: `app.js` App Lifecycle

> `app.js` is the entry point of your mini-program. It registers global lifecycle hooks (`onLaunch`, `onShow`, `onHide`, `onError`) that run for the entire app.

## In This Chapter
* `App()` Registration
* `onLaunch`, `onShow`, `onHide`, `onError`

## `app.js` Lifecycle Hooks
```javascript
App({
  onLaunch(options) {
    console.log("App launched", options.scene);
  },
  onShow(options) {
    console.log("App in foreground");
  },
  onHide() {
    console.log("App in background");
  },
  onError(msg) {
    console.error("Global error:", msg);
  }
});
```

| Hook | When It Fires |
| :--- | :--- |
| `onLaunch` | Once when the mini-program initializes |
| `onShow` | On startup or when returning from background |
| `onHide` | When the user switches away or locks screen |
| `onError` | When an uncaught script error occurs |

:::tryit
title: App Lifecycle Log
maml: |
  <view class="card">
    <text class="h">App() Lifecycle Order</text>
    <text class="step">1. onLaunch() — Cold start</text>
    <text class="step">2. onShow() — Visible</text>
    <text class="step">3. onHide() — Backgrounded</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .h { display: block; font-weight: bold; color: #04AA6D; margin-bottom: 10px; }
  .step { display: block; padding: 6px 0; border-bottom: 1px solid #eee; font-size: 14px; }
data: |
  {}
:::
