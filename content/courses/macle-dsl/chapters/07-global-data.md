# Chapter 7: Global Data

> `globalData` in `app.js` lets you store shared state (like user info or theme settings) and read or update it from any page using `getApp()`.

## In This Chapter
* Defining `globalData` in `app.js`
* Accessing `getApp()` Across Pages

## Sharing State with `globalData`
```javascript
// app.js
App({
  globalData: { userInfo: null, theme: "green" }
});

// pages/index/index.js
const app = getApp();
Page({
  onLoad() {
    console.log(app.globalData.theme); // "green"
  }
});
```

:::tip
**TIP:** Call `getApp()` inside page lifecycle hooks or methods rather than at the top of `app.js` itself.
:::

:::tryit
title: Global Data Display
maml: |
  <view class="card">
    <text class="h">App Global Data</text>
    <text class="row">App Name: {{appName}}</text>
    <text class="row">Theme: {{theme}}</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .h { display: block; font-weight: bold; margin-bottom: 8px; color: #04AA6D; }
  .row { display: block; font-size: 14px; margin-bottom: 4px; }
data: |
  { "appName": "Telebirr MiniApp", "theme": "green" }
:::
