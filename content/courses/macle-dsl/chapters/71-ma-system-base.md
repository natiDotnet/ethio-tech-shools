# Chapter 71: `ma.*` System & Base APIs

> System & Base APIs (`ma.getSystemInfoSync`, `ma.canIUse`, `ma.getUpdateManager`) let your app inspect device dimensions, check API support, and manage updates.

## In This Chapter

* `ma.getSystemInfoSync()` & `ma.getSystemSetting()`
* `ma.canIUse()` Feature Detection
* `ma.getLaunchOptionsSync()` & `ma.getUpdateManager()`

---

## Querying System Info

```javascript
const info = ma.getSystemInfoSync();
console.log(info.platform, info.screenWidth, info.statusBarHeight);
```

## Checking API Availability (`ma.canIUse`)

```javascript
if (ma.canIUse("button.open-type.getUserInfo")) {
  // Safe to use
}
```

| API | Purpose |
| :--- | :--- |
| `ma.getSystemInfoSync` | Synchronously get device model, OS, screen dimensions |
| `ma.getStatusBarHeight` | Get status bar height for custom headers |
| `ma.getLaunchOptionsSync` | Get startup scene and query parameters |
| `ma.getUpdateManager` | Listen for and apply new mini-program versions |
| `ma.base64ToArrayBuffer` / `ma.arrayBufferToBase64` | Binary/Base64 conversion |

:::tryit
title: System Info Card
maml: |
  <view class="card">
    <text class="h">ma.getSystemInfoSync()</text>
    <text class="row">Platform: {{platform}}</text>
    <text class="row">Screen: {{width}} &times; {{height}}</text>
    <text class="row">Status Bar: {{statusBar}}px</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .h { display: block; font-weight: bold; color: #04AA6D; margin-bottom: 10px; }
  .row { display: block; padding: 6px 0; border-bottom: 1px solid #eee; font-size: 14px; }
data: |
  { "platform": "Android / iOS", "width": 375, "height": 812, "statusBar": 44 }
:::
