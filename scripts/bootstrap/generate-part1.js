const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, 'content', 'chapters');

function writeCh(file, content) {
  fs.writeFileSync(path.join(DIR, file), content.trim() + '\n', 'utf8');
}

const chapters1to35 = [
  ['01-macle-introduction.md', `# Chapter 1: Macle Introduction

## In This Chapter
* Overview of Macle Mini-Programs
* Dual-Thread Model (Rendering Layer vs. Logic Layer)
* Telebirr Super App Context

## What is Macle?
Macle is a Mini-Program platform for building lightweight mobile applications that run inside host Super Apps (such as **Telebirr**) without separate app-store downloads.

| Web Concept | Macle Equivalent | Extension |
| :--- | :--- | :--- |
| HTML | MAML | \`.maml\` |
| CSS | MASS | \`.mass\` |
| JS | Page/App JS + SJS | \`.js\`, \`.sjs\` |
| Config | JSON | \`.json\` |

## Dual-Thread Model
1. **Rendering Layer**: Displays MAML + MASS and executes SJS.
2. **Logic Layer**: Runs JavaScript (\`App()\`, \`Page()\`, \`ma.*\` APIs).

:::note
**NOTE:** The Logic Layer has no browser DOM (\`document\`). Always update the UI with \`this.setData()\`.
:::

:::tryit
title: Hello Macle
maml: |
  <view class="card">
    <text class="title">Welcome to Macle!</text>
    <text class="sub">Dual-thread mini-program architecture.</text>
  </view>
mass: |
  .card { padding: 18px; background: #fff; border-left: 5px solid #04AA6D; border-radius: 6px; }
  .title { display: block; font-size: 18px; font-weight: bold; color: #04AA6D; margin-bottom: 6px; }
  .sub { font-size: 14px; color: #555; }
data: |
  {}
:::`],

  ['02-project-structure.md', `# Chapter 2: Project Structure

## In This Chapter
* Root Project Files
* The 4-File Page Unit (\`.maml\`, \`.mass\`, \`.js\`, \`.json\`)

## Root Directory
\`\`\`text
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
\`\`\`

:::note
**NOTE:** All four files of a page (\`.maml\`, \`.mass\`, \`.js\`, \`.json\`) must share the exact same path and filename.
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
:::`],

  ['03-app-json-pages.md', `# Chapter 3: \`app.json\` Pages

## In This Chapter
* Page Registration
* Route Ordering & Home Page

## Registering Pages
Every page in your mini-program must be listed in the \`pages\` array of \`app.json\`. The **first** entry is the default launch page.

\`\`\`json
{
  "pages": [
    "pages/index/index",
    "pages/logs/logs",
    "pages/profile/profile"
  ]
}
\`\`\`

:::tip
**TIP:** Omit the file extension (\`.maml\`) in \`pages\` — Macle automatically loads \`.maml\`, \`.mass\`, \`.js\`, and \`.json\`.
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
:::`],

  ['04-app-json-window.md', `# Chapter 4: \`app.json\` Window

## In This Chapter
* Navigation Bar Colors & Title
* Text Style & Background Colors

## Window Configuration
\`\`\`json
{
  "window": {
    "navigationBarBackgroundColor": "#04AA6D",
    "navigationBarTextStyle": "white",
    "navigationBarTitleText": "Macle Store",
    "backgroundColor": "#f5f5f5",
    "backgroundTextStyle": "dark"
  }
}
\`\`\`

| Property | Type | Description |
| :--- | :--- | :--- |
| \`navigationBarBackgroundColor\` | HexColor | Top bar background color |
| \`navigationBarTextStyle\` | String | \`black\` or \`white\` |
| \`navigationBarTitleText\` | String | Top bar title text |
| \`backgroundColor\` | HexColor | Window pull-down background |

:::tryit
title: Window Navigation Bar Preview
maml: |
  <view class="nav">
    <text class="nav-text">Macle Store</text>
  </view>
  <view class="content"><text>Page content area</text></view>
mass: |
  .nav { background: #04AA6D; color: #fff; padding: 14px; text-align: center; }
  .nav-text { font-weight: bold; font-size: 16px; }
  .content { padding: 24px; text-align: center; color: #555; }
data: |
  {}
:::`],

  ['05-app-json-tabbar.md', `# Chapter 5: \`app.json\` TabBar

## In This Chapter
* Bottom Tabs & Icons
* Active Colors & \`list\` Setup

## Configuring \`tabBar\`
Add a bottom navigation bar in \`app.json\` with 2 to 5 items:

\`\`\`json
{
  "tabBar": {
    "color": "#666666",
    "selectedColor": "#04AA6D",
    "backgroundColor": "#ffffff",
    "list": [
      { "pagePath": "pages/index/index", "text": "Home", "iconPath": "images/home.png", "selectedIconPath": "images/home-on.png" },
      { "pagePath": "pages/profile/profile", "text": "Profile", "iconPath": "images/user.png", "selectedIconPath": "images/user-on.png" }
    ]
  }
}
\`\`\`

:::note
**NOTE:** Every \`pagePath\` inside \`tabBar.list\` must also be registered in \`app.json\`'s \`pages\` array.
:::

:::tryit
title: Bottom TabBar Layout
maml: |
  <view class="page-area"><text>Active Tab: Home</text></view>
  <view class="tabbar">
    <view class="tab active"><text>Home</text></view>
    <view class="tab"><text>Orders</text></view>
    <view class="tab"><text>Profile</text></view>
  </view>
mass: |
  .page-area { padding: 40px 16px; text-align: center; background: #fff; border-radius: 8px; margin-bottom: 16px; }
  .tabbar { display: flex; background: #fff; border-top: 1px solid #ddd; padding: 10px 0; border-radius: 8px; }
  .tab { flex: 1; text-align: center; font-size: 13px; color: #666; }
  .tab.active { color: #04AA6D; font-weight: bold; }
data: |
  {}
:::`],

  ['06-app-lifecycle.md', `# Chapter 6: \`app.js\` App Lifecycle

## In This Chapter
* \`App()\` Registration
* \`onLaunch\`, \`onShow\`, \`onHide\`, \`onError\`

## \`app.js\` Lifecycle Hooks
\`\`\`javascript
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
\`\`\`

| Hook | When It Fires |
| :--- | :--- |
| \`onLaunch\` | Once when the mini-program initializes |
| \`onShow\` | On startup or when returning from background |
| \`onHide\` | When the user switches away or locks screen |
| \`onError\` | When an uncaught script error occurs |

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
:::`],

  ['07-global-data.md', `# Chapter 7: Global Data

## In This Chapter
* Defining \`globalData\` in \`app.js\`
* Accessing \`getApp()\` Across Pages

## Sharing State with \`globalData\`
\`\`\`javascript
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
\`\`\`

:::tip
**TIP:** Call \`getApp()\` inside page lifecycle hooks or methods rather than at the top of \`app.js\` itself.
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
:::`],

  ['08-page-json.md', `# Chapter 8: \`page.json\` Configuration

## In This Chapter
* Page-Level Navigation Overrides
* Pull-Down Refresh & Custom Components

## \`page.json\` Example
Each page can override \`app.json\`'s \`window\` properties in its own \`.json\` file:

\`\`\`json
{
  "navigationBarTitleText": "Order Details",
  "navigationBarBackgroundColor": "#282A35",
  "navigationBarTextStyle": "white",
  "enablePullDownRefresh": true,
  "usingComponents": {}
}
\`\`\`

:::tryit
title: Page Navigation Override
maml: |
  <view class="dark-nav"><text>Order Details (page.json override)</text></view>
  <view class="body"><text>Inherits app.json, overrides title &amp; color.</text></view>
mass: |
  .dark-nav { background: #282A35; color: #fff; padding: 14px; text-align: center; font-weight: bold; }
  .body { padding: 20px; background: #fff; text-align: center; font-size: 14px; }
data: |
  {}
:::`],

  ['09-page-lifecycle.md', `# Chapter 9: \`Page()\` Lifecycle Hooks

## In This Chapter
* \`onLoad\`, \`onShow\`, \`onReady\`, \`onHide\`, \`onUnload\`

## Lifecycle Execution Order
\`\`\`javascript
Page({
  data: { status: "ready" },
  onLoad(options) { /* 1. Page created; read query options */ },
  onShow()        { /* 2. Page visible */ },
  onReady()       { /* 3. Initial render complete */ },
  onHide()        { /* 4. Navigated away or backgrounded */ },
  onUnload()      { /* 5. Page closed/destroyed */ }
});
\`\`\`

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
:::`],

  ['10-pull-down-refresh.md', `# Chapter 10: Page Pull-Down Refresh

## In This Chapter
* \`onPullDownRefresh\`
* \`onReachBottom\` Infinite Scroll

## Enabling Pull-Down Refresh
1. Set \`"enablePullDownRefresh": true\` in \`page.json\`.
2. Handle \`onPullDownRefresh()\` in \`page.js\` and stop the spinner with \`ma.stopPullDownRefresh()\`:

\`\`\`javascript
Page({
  onPullDownRefresh() {
    this.fetchLatestData(() => ma.stopPullDownRefresh());
  },
  onReachBottom() {
    this.loadMoreItems();
  }
});
\`\`\`

:::tryit
title: Refresh & Load More Pattern
maml: |
  <view class="card">
    <text class="h">Feed (Pull-Down &amp; Reach-Bottom)</text>
    <view ma:for="{{items}}" ma:key="*this" class="item">{{item}}</view>
    <text class="foot">Scroll to bottom triggers onReachBottom()</text>
  </view>
mass: |
  .card { padding: 14px; background: #fff; border-radius: 8px; }
  .h { display: block; font-weight: bold; margin-bottom: 10px; color: #04AA6D; }
  .item { padding: 10px; border-bottom: 1px solid #eee; font-size: 14px; }
  .foot { display: block; text-align: center; font-size: 12px; color: #888; margin-top: 10px; }
data: |
  { "items": ["Post #1", "Post #2", "Post #3"] }
:::`],

  ['11-maml-data-binding.md', `# Chapter 11: MAML Data Binding

## In This Chapter
* Mustache Syntax \`{{ }}\` on Text
* Binding Component Attributes

## Text & Attribute Binding
\`\`\`maml
<view id="card-{{id}}" class="box">
  <text>{{message}}</text>
</view>
\`\`\`

:::note
**NOTE:** Always wrap expressions inside quotes when binding attributes: \`hidden="{{isHidden}}"\`.
:::

:::tryit
title: Mustache Text & Attribute Binding
maml: |
  <view id="user-{{id}}" class="card">
    <text class="name">{{name}}</text>
    <text class="role">{{role}}</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .name { display: block; font-size: 18px; font-weight: bold; color: #04AA6D; }
  .role { font-size: 14px; color: #555; }
data: |
  { "id": 101, "name": "Dawit", "role": "Macle Developer" }
:::`],

  ['12-maml-expressions.md', `# Chapter 12: MAML Expressions

## In This Chapter
* Arithmetic Operations
* String Concatenation & Ternary Logic

## Expressions in \`{{ }}\`
\`\`\`maml
<text>Subtotal: {{price * qty}}</text>
<text>{{"Hello, " + user}}</text>
<text>{{paid ? "Paid" : "Pending"}}</text>
\`\`\`

:::tryit
title: Expressions in MAML
maml: |
  <view class="card">
    <text class="row">Price: \${{price}} &times; {{qty}} = \${{price * qty}}</text>
    <text class="badge">{{paid ? "PAID" : "UNPAID"}}</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .row { display: block; font-size: 15px; margin-bottom: 8px; }
  .badge { display: inline-block; padding: 4px 10px; background: #04AA6D; color: #fff; border-radius: 4px; font-size: 12px; }
data: |
  { "price": 12, "qty": 3, "paid": true }
:::`],

  ['13-maml-if.md', `# Chapter 13: MAML \`ma:if\` Conditionals

## In This Chapter
* \`ma:if\`, \`ma:elif\`, \`ma:else\`
* \`ma:if\` vs. \`hidden\`

## Conditional Branches
\`\`\`maml
<view ma:if="{{score >= 90}}">Grade: A</view>
<view ma:elif="{{score >= 60}}">Grade: Pass</view>
<view ma:else>Grade: Try Again</view>
\`\`\`

:::note
**NOTE:** \`ma:if\` is lazy and destroys/recreates nodes; \`hidden\` keeps nodes rendered and toggles visibility.
:::

:::tryit
title: ma:if / ma:elif / ma:else
maml: |
  <view class="card">
    <text class="title">Score: {{score}}</text>
    <view ma:if="{{score >= 90}}" class="ok">Excellent (A)</view>
    <view ma:elif="{{score >= 60}}" class="pass">Passed</view>
    <view ma:else class="fail">Needs Review</view>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .title { display: block; font-weight: bold; margin-bottom: 8px; }
  .ok { color: #04AA6D; font-weight: bold; }
  .pass { color: #2196F3; font-weight: bold; }
  .fail { color: #e64340; font-weight: bold; }
data: |
  { "score": 92 }
:::`],

  ['14-maml-block.md', `# Chapter 14: MAML \`<block>\` Tag

## In This Chapter
* Logical Wrapper Without DOM Nodes

## Using \`<block>\`
\`<block>\` is not a visual component — it never renders an element in the page tree. It exists purely to group multiple tags under \`ma:if\` or \`ma:for\`:

\`\`\`maml
<block ma:if="{{showDetails}}">
  <view>Line 1</view>
  <view>Line 2</view>
</block>
\`\`\`

:::tryit
title: Grouping with <block>
maml: |
  <view class="card">
    <block ma:if="{{visible}}">
      <text class="h">Grouped Header</text>
      <text class="p">Grouped Paragraph (no extra wrapper view)</text>
    </block>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .h { display: block; font-weight: bold; color: #04AA6D; margin-bottom: 4px; }
  .p { font-size: 14px; color: #444; }
data: |
  { "visible": true }
:::`],

  ['15-maml-for.md', `# Chapter 15: MAML \`ma:for\` Loops

## In This Chapter
* Iterating Arrays
* Default \`item\` and \`index\` vs. Custom Names

## Looping with \`ma:for\`
\`\`\`maml
<view ma:for="{{fruits}}" ma:for-index="idx" ma:for-item="fruit" ma:key="*this">
  {{idx + 1}}. {{fruit}}
</view>
\`\`\`

:::tryit
title: Iterating an Array with ma:for
maml: |
  <view class="list">
    <view ma:for="{{fruits}}" ma:key="*this" class="row">
      <text>{{index + 1}}. {{item}}</text>
    </view>
  </view>
mass: |
  .list { padding: 12px; background: #fff; border-radius: 8px; }
  .row { padding: 8px; border-bottom: 1px solid #eee; font-size: 14px; }
data: |
  { "fruits": ["Mango", "Avocado", "Papaya"] }
:::`],

  ['16-maml-key.md', `# Chapter 16: MAML \`ma:key\`

## In This Chapter
* Why \`ma:key\` Matters
* Property Name vs. \`*this\`

## Preserving Component State
When items are added, removed, or re-ordered in a list, \`ma:key\` tells Macle how to track each item's identity:

1. **Property string**: \`ma:key="id"\` (when items are objects with a unique \`id\`).
2. **\`*this\`**: \`ma:key="*this"\` (when items are unique strings or numbers).

:::tryit
title: Keyed List Items
maml: |
  <view class="box">
    <view ma:for="{{users}}" ma:key="id" class="row">
      <text>#{{item.id}} — {{item.name}}</text>
    </view>
  </view>
mass: |
  .box { padding: 12px; background: #fff; border-radius: 8px; }
  .row { padding: 8px; border-bottom: 1px solid #eee; font-size: 14px; }
data: |
  { "users": [{"id": 10, "name": "Sara"}, {"id": 20, "name": "Abel"}] }
:::`],

  ['17-maml-templates.md', `# Chapter 17: MAML Templates

## In This Chapter
* \`<template>\` Definition & Usage
* \`<import>\` vs. \`<include>\`

## Defining & Calling Templates
\`\`\`maml
<template name="badge">
  <view class="badge">{{label}}</view>
</template>
<template is="badge" data="{{label: 'New'}}" />
\`\`\`

* **\`<import src="a.maml" />\`**: Imports only \`<template>\` blocks.
* **\`<include src="header.maml" />\`**: Copies all non-\`<template>\` markup inline.

:::tryit
title: Reusable Badge Pattern
maml: |
  <view class="wrap">
    <text class="badge">{{label}}</text>
  </view>
mass: |
  .wrap { padding: 20px; background: #fff; border-radius: 8px; text-align: center; }
  .badge { background: #04AA6D; color: #fff; padding: 6px 14px; border-radius: 16px; font-weight: bold; }
data: |
  { "label": "Featured Template" }
:::`],

  ['18-view.md', `# Chapter 18: \`<view>\` Container

## In This Chapter
* Core Box Layout
* Flexbox Wrapper

## The \`<view>\` Component
\`<view>\` is Macle's equivalent of HTML's \`<div>\`. Use it to structure cards, rows, columns, and modals.

:::tryit
title: <view> Card Layout
maml: |
  <view class="card">
    <view class="header"><text>Header View</text></view>
    <view class="body"><text>Body View</text></view>
  </view>
mass: |
  .card { background: #fff; border-radius: 8px; overflow: hidden; border: 1px solid #ddd; }
  .header { background: #04AA6D; color: #fff; padding: 10px 14px; font-weight: bold; }
  .body { padding: 14px; font-size: 14px; }
data: |
  {}
:::`],

  ['19-scroll-view-vertical.md', `# Chapter 19: \`<scroll-view>\` Vertical

## In This Chapter
* Vertical Scrolling (\`scroll-y\`)
* Fixed Height Requirement & \`scroll-top\`

## Vertical \`<scroll-view>\`
\`\`\`maml
<scroll-view scroll-y="true" style="height: 150px;" bindscrolltolower="loadMore">
  <view class="row" ma:for="{{rows}}" ma:key="*this">{{item}}</view>
</scroll-view>
\`\`\`

:::note
**NOTE:** Vertical \`<scroll-view>\` requires an explicit fixed \`height\` in MASS.
:::

:::tryit
title: Vertical Scroll-View
maml: |
  <scroll-view scroll-y="true" class="v-scroll">
    <view ma:for="{{rows}}" ma:key="*this" class="row">{{item}}</view>
  </scroll-view>
mass: |
  .v-scroll { height: 140px; overflow-y: auto; background: #fff; border: 1px solid #ccc; border-radius: 6px; padding: 6px; }
  .row { padding: 10px; border-bottom: 1px solid #eee; font-size: 14px; }
data: |
  { "rows": ["Row 1", "Row 2", "Row 3", "Row 4", "Row 5", "Row 6"] }
:::`],

  ['20-scroll-view-horizontal.md', `# Chapter 20: \`<scroll-view>\` Horizontal

## In This Chapter
* Horizontal Scrolling (\`scroll-x\`)
* \`enable-flex\` & \`white-space: nowrap\`

## Horizontal \`<scroll-view>\`
Set \`scroll-x="true"\` and \`enable-flex="true"\` (or \`white-space: nowrap\`) to create horizontal category strips:

:::tryit
title: Horizontal Scroll-View
maml: |
  <scroll-view scroll-x="true" class="h-scroll">
    <view class="chip">All</view>
    <view class="chip">Food</view>
    <view class="chip">Travel</view>
    <view class="chip">Bills</view>
    <view class="chip">Top-Up</view>
    <view class="chip">Movies</view>
  </scroll-view>
mass: |
  .h-scroll { display: flex; gap: 8px; overflow-x: auto; padding: 10px; background: #fff; border-radius: 8px; }
  .chip { flex-shrink: 0; padding: 6px 14px; background: #D9EEE1; color: #04AA6D; border-radius: 16px; font-size: 13px; font-weight: bold; }
data: |
  {}
:::`],

  ['21-swiper.md', `# Chapter 21: \`<swiper>\` Carousels

## In This Chapter
* Banners & Autoplay
* \`indicator-dots\` & \`interval\`

## \`<swiper>\` Attributes
| Attribute | Default | Description |
| :--- | :--- | :--- |
| \`indicator-dots\` | \`false\` | Show pagination dots |
| \`autoplay\` | \`false\` | Auto-advance slides |
| \`interval\` | \`5000\` | Delay between slides (ms) |
| \`circular\` | \`false\` | Loop seamlessly |

:::tryit
title: Swiper Banner Preview
maml: |
  <swiper indicator-dots="true" autoplay="true" class="banner-box">
    <swiper-item class="slide s1"><text>Promo Banner 1</text></swiper-item>
  </swiper>
mass: |
  .banner-box { border-radius: 10px; overflow: hidden; }
  .slide { padding: 36px 16px; text-align: center; color: #fff; font-weight: bold; font-size: 18px; }
  .s1 { background: linear-gradient(135deg, #04AA6D, #059862); }
data: |
  {}
:::`],

  ['22-swiper-item.md', `# Chapter 22: \`<swiper-item>\`

## In This Chapter
* Carousel Slides & Sizing Rules

## Using \`<swiper-item>\`
Only \`<swiper-item>\` components may be placed directly inside \`<swiper>\`. Their width and height are automatically set to \`100%\`.

:::tryit
title: Swiper Item Slide
maml: |
  <view class="slide"><text>Slide 1 (100% width &amp; height inside swiper)</text></view>
mass: |
  .slide { background: #2196F3; color: #fff; padding: 32px 16px; border-radius: 8px; text-align: center; font-weight: bold; }
data: |
  {}
:::`],

  ['23-cover-view.md', `# Chapter 23: \`<cover-view>\` & \`<cover-image>\`

## In This Chapter
* Overlaying Native Components (\`<video>\`, \`<map>\`)

## Native Overlays
\`<cover-view>\` and \`<cover-image>\` render above native components like \`<video>\` and \`<map>\`. Only \`<cover-view>\`, \`<cover-image>\`, and \`<button>\` can be nested inside \`<cover-view>\`.

:::tryit
title: Overlay Badge Pattern
maml: |
  <view class="stage">
    <text class="bg-label">Native Video / Map Area</text>
    <view class="overlay"><text>LIVE</text></view>
  </view>
mass: |
  .stage { position: relative; height: 140px; background: #282A35; color: #ccc; border-radius: 8px; display: flex; align-items: center; justify-content: center; }
  .overlay { position: absolute; top: 10px; left: 10px; background: #e64340; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; }
data: |
  {}
:::`],

  ['24-text.md', `# Chapter 24: \`<text>\` Element

## In This Chapter
* Inline Text, \`selectable\`, \`space\`, and \`decode\`

## \`<text>\` Attributes
| Attribute | Default | Description |
| :--- | :--- | :--- |
| \`selectable\` | \`false\` | Allow user to select/copy text |
| \`space\` | — | Preserve spaces (\`ensp\`, \`emsp\`, \`nbsp\`) |
| \`decode\` | \`false\` | Decode HTML entities (\`&lt;\`, \`&amp;\`, etc.) |

:::tryit
title: Selectable Text
maml: |
  <view class="card">
    <text selectable="true">Long-press to copy: MACLE-2026</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; font-size: 15px; }
data: |
  {}
:::`],

  ['25-icon.md', `# Chapter 25: \`<icon>\` Element

## In This Chapter
* Built-in Icon \`type\`, \`size\`, and \`color\`

## Supported Icon Types
\`success\`, \`success_no_circle\`, \`info\`, \`warn\`, \`waiting\`, \`cancel\`, \`download\`, \`search\`, \`clear\`.

:::tryit
title: System Icons
maml: |
  <view class="row">
    <icon type="success" size="28" />
    <icon type="info" size="28" />
    <icon type="warn" size="28" />
  </view>
mass: |
  .row { display: flex; gap: 16px; padding: 20px; background: #fff; border-radius: 8px; justify-content: center; }
data: |
  {}
:::`],

  ['26-rich-text.md', `# Chapter 26: \`<rich-text>\` Element

## In This Chapter
* Rendering HTML Strings and Node Trees

## Using \`<rich-text>\`
Pass an HTML string or a JSON node array to \`nodes\`:

\`\`\`maml
<rich-text nodes="<p>Hello <b>Macle</b>!</p>" />
\`\`\`

:::tryit
title: Rich Text Content
maml: |
  <view class="card">
    <text class="bold">Bold Title</text>
    <text> — rendered cleanly inside rich-text.</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; font-size: 14px; }
  .bold { font-weight: bold; color: #04AA6D; }
data: |
  {}
:::`],

  ['27-progress.md', `# Chapter 27: \`<progress>\` Bar

## In This Chapter
* \`percent\`, \`show-info\`, \`stroke-width\`, and \`activeColor\`

## \`<progress>\` Example
\`\`\`maml
<progress percent="65" show-info="true" stroke-width="6" activeColor="#04AA6D" />
\`\`\`

:::tryit
title: Progress Bar
maml: |
  <view class="card">
    <text class="lbl">Download Progress</text>
    <progress percent="75" show-info="true" />
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .lbl { display: block; font-size: 14px; margin-bottom: 8px; font-weight: bold; }
data: |
  {}
:::`],

  ['28-button.md', `# Chapter 28: \`<button>\` Element

## In This Chapter
* \`type\`, \`size\`, \`plain\`, \`loading\`, \`disabled\`

## Button Variants
\`\`\`maml
<button type="primary" size="default">Primary</button>
<button type="default" size="mini">Mini</button>
<button type="warn" loading="true">Deleting...</button>
\`\`\`

:::tryit
title: Macle Buttons
maml: |
  <view class="card">
    <button class="btn-primary">Primary Button</button>
    <button class="btn-warn">Warn Button</button>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; display: flex; flex-direction: column; gap: 10px; }
  .btn-primary { background: #04AA6D; color: #fff; border: none; padding: 10px; border-radius: 6px; font-size: 15px; }
  .btn-warn { background: #e64340; color: #fff; border: none; padding: 10px; border-radius: 6px; font-size: 15px; }
data: |
  {}
:::`],

  ['29-input.md', `# Chapter 29: \`<input>\` Element

## In This Chapter
* \`type\` (\`text\`, \`number\`, \`digit\`, \`idcard\`)
* \`password\`, \`placeholder\`, \`bindinput\`

## Input Example
\`\`\`maml
<input type="number" placeholder="Enter phone number" maxlength="10" bindinput="onPhone" />
\`\`\`

:::tryit
title: Text & Number Inputs
maml: |
  <view class="card">
    <text class="lbl">Username</text>
    <input class="inp" placeholder="e.g. abebe" />
    <text class="lbl">PIN</text>
    <input class="inp" type="password" placeholder="Enter PIN" />
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .lbl { display: block; font-size: 13px; margin-bottom: 4px; color: #555; }
  .inp { width: 100%; box-sizing: border-box; padding: 8px 10px; border: 1px solid #ccc; border-radius: 6px; margin-bottom: 12px; }
data: |
  {}
:::`],

  ['30-textarea.md', `# Chapter 30: \`<textarea>\` Element

## In This Chapter
* Multi-line Input, \`auto-height\`, \`maxlength\`

## \`<textarea>\` Example
\`\`\`maml
<textarea placeholder="Write your comment..." auto-height="true" maxlength="200" />
\`\`\`

:::tryit
title: Multi-Line Textarea
maml: |
  <view class="card">
    <text class="lbl">Delivery Notes</text>
    <textarea class="ta" placeholder="Gate code or landmarks..."></textarea>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .lbl { display: block; font-size: 13px; margin-bottom: 6px; font-weight: bold; }
  .ta { width: 100%; height: 80px; box-sizing: border-box; padding: 8px; border: 1px solid #ccc; border-radius: 6px; }
data: |
  {}
:::`],

  ['31-form.md', `# Chapter 31: \`<form>\` Container

## In This Chapter
* Aggregating Values via \`bindsubmit\` & \`bindreset\`

## Form Submission
Give every input a \`name\` attribute inside \`<form>\`:

\`\`\`maml
<form bindsubmit="onSubmit" bindreset="onReset">
  <input name="email" placeholder="Email" />
  <button form-type="submit" type="primary">Submit</button>
</form>
\`\`\`

:::tryit
title: Form Container
maml: |
  <view class="card">
    <input class="inp" placeholder="Your Email" />
    <button class="btn" bindtap="showDemoToast">Submit Form</button>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .inp { width: 100%; box-sizing: border-box; padding: 8px; border: 1px solid #ccc; border-radius: 6px; margin-bottom: 10px; }
  .btn { width: 100%; background: #04AA6D; color: #fff; border: none; padding: 10px; border-radius: 6px; }
data: |
  {}
:::`],

  ['32-checkbox.md', `# Chapter 32: \`<checkbox>\` & \`<checkbox-group>\`

## In This Chapter
* Multi-Select Checkboxes & \`bindchange\`

## Example
\`\`\`maml
<checkbox-group bindchange="onCheck">
  <label><checkbox value="maml" checked="true" /> MAML</label>
  <label><checkbox value="mass" /> MASS</label>
</checkbox-group>
\`\`\`

:::tryit
title: Checkbox Group
maml: |
  <view class="card">
    <view class="opt"><switch checked="true" /><text>MAML</text></view>
    <view class="opt"><switch /><text>MASS</text></view>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .opt { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; font-size: 14px; }
data: |
  {}
:::`],

  ['33-radio.md', `# Chapter 33: \`<radio>\` & \`<radio-group>\`

## In This Chapter
* Single-Select Radio Buttons & \`bindchange\`

## Example
\`\`\`maml
<radio-group bindchange="onSelect">
  <label><radio value="etb" checked="true" /> ETB</label>
  <label><radio value="usd" /> USD</label>
</radio-group>
\`\`\`

:::tryit
title: Radio Selection
maml: |
  <view class="card">
    <text class="h">Select Currency</text>
    <view class="opt"><text>&#9673; ETB (Ethiopian Birr)</text></view>
    <view class="opt"><text>&#9675; USD (US Dollar)</text></view>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .h { display: block; font-weight: bold; margin-bottom: 8px; }
  .opt { padding: 6px 0; font-size: 14px; }
data: |
  {}
:::`],

  ['34-switch.md', `# Chapter 34: \`<switch>\` Element

## In This Chapter
* Boolean Toggles & \`bindchange\`

## Example
\`\`\`maml
<switch checked="{{enabled}}" color="#04AA6D" bindchange="onToggle" />
\`\`\`

:::tryit
title: Switch Toggle
maml: |
  <view class="row">
    <text>Dark Theme</text>
    <switch checked="true" />
  </view>
mass: |
  .row { display: flex; justify-content: space-between; align-items: center; padding: 16px; background: #fff; border-radius: 8px; font-size: 15px; }
data: |
  {}
:::`],

  ['35-slider.md', `# Chapter 35: \`<slider>\` Element

## In This Chapter
* \`min\`, \`max\`, \`step\`, \`show-value\`

## Example
\`\`\`maml
<slider min="0" max="100" step="5" value="50" show-value="true" bindchange="onSlide" />
\`\`\`

:::tryit
title: Slider Progress
maml: |
  <view class="card">
    <text class="lbl">Volume: 60%</text>
    <progress percent="60" show-info="true" />
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .lbl { display: block; margin-bottom: 8px; font-weight: bold; }
data: |
  {}
:::`]
];

for (const [file, body] of chapters1to35) {
  writeCh(file, body);
}
console.log('Generated chapters 1-35.');
