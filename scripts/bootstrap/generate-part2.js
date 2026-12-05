const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, 'content', 'chapters');

function writeCh(file, content) {
  fs.writeFileSync(path.join(DIR, file), content.trim() + '\n', 'utf8');
}

const chapters36to70 = [
  ['36-picker.md', `# Chapter 36: \`<picker>\` Selector

## In This Chapter
* Standard Selectors: \`selector\`, \`date\`, \`time\`, \`region\`

## \`<picker>\` Example
\`\`\`maml
<picker mode="selector" range="{{cities}}" value="{{idx}}" bindchange="onCityChange">
  <view class="picker">Selected: {{cities[idx]}}</view>
</picker>
\`\`\`

:::tryit
title: Picker Display
maml: |
  <view class="card">
    <text class="lbl">Selected City:</text>
    <text class="val">{{city}}</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; display: flex; justify-content: space-between; }
  .lbl { color: #555; }
  .val { font-weight: bold; color: #04AA6D; }
data: |
  { "city": "Addis Ababa" }
:::`],

  ['37-picker-view.md', `# Chapter 37: \`<picker-view>\` & \`<picker-view-column>\`

## In This Chapter
* Inline Embedded Scroll Wheels

## Rules
Only \`<picker-view-column>\` components may be placed inside \`<picker-view>\`. Each column renders a scrollable wheel directly inside the page.

\`\`\`maml
<picker-view indicator-style="height: 50px;" style="width: 100%; height: 200px;">
  <picker-view-column>
    <view ma:for="{{years}}" ma:key="*this">{{item}}</view>
  </picker-view-column>
</picker-view>
\`\`\``],

  ['38-label.md', `# Chapter 38: \`<label>\` Element

## In This Chapter
* Focusing & Triggering Associated Form Controls

## Using \`<label>\`
Wrap a control inside \`<label>\` or link it via \`for="controlId"\` so tapping the text toggles the control.

\`\`\`maml
<checkbox id="agree" />
<label for="agree">I accept the terms</label>
\`\`\``],

  ['39-navigator.md', `# Chapter 39: \`<navigator>\` Element

## In This Chapter
* Declarative Routing, \`open-type\`, URL Query Params

## \`open-type\` Modes
| Mode | Behavior |
| :--- | :--- |
| \`navigate\` | Push new page onto stack |
| \`redirect\` | Replace current page |
| \`switchTab\` | Switch to a \`tabBar\` page |
| \`navigateBack\` | Go back \`delta\` pages |

:::tryit
title: Navigator Link
maml: |
  <view class="card">
    <navigator url="/pages/detail/detail?id=42" open-type="navigate">
      <button class="btn">Go to Detail (id=42)</button>
    </navigator>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .btn { width: 100%; background: #04AA6D; color: #fff; border: none; padding: 10px; border-radius: 6px; }
data: |
  {}
:::`],

  ['40-image.md', `# Chapter 40: \`<image>\` Element

## In This Chapter
* Image Loading, \`mode\` Cropping, \`lazy-load\`

## Common \`mode\` Values
\`scaleToFill\`, \`aspectFit\`, \`aspectFill\`, \`widthFix\`.

:::tryit
title: Image Component
maml: |
  <view class="card">
    <image class="img" mode="aspectFit" src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='90'><rect width='200' height='90' rx='10' fill='%2304AA6D'/><text x='100' y='52' font-size='20' font-family='sans-serif' fill='white' text-anchor='middle'>Macle Image</text></svg>" />
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; text-align: center; }
  .img { width: 200px; height: 90px; }
data: |
  {}
:::`],

  ['41-video.md', `# Chapter 41: \`<video>\` Element

## In This Chapter
* Video Playback, \`controls\`, Full-Screen Events

## \`<video>\` Example
\`\`\`maml
<video id="myVideo" src="https://example.com/clip.mp4" controls="true" autoplay="false" />
\`\`\`

Control playback in JS via \`ma.createVideoContext('myVideo')\`.`],

  ['42-audio.md', `# Chapter 42: \`<audio>\` Element

## In This Chapter
* Audio Streaming & \`AudioContext\`

## \`<audio>\` Example
\`\`\`maml
<audio id="myAudio" src="{{audioUrl}}" name="Track 1" controls="true" />
\`\`\`

Control playback programmatically with \`ma.createAudioContext('myAudio')\`.`],

  ['43-camera.md', `# Chapter 43: \`<camera>\` Element

## In This Chapter
* In-App Camera Viewports & Frame Capture

## \`<camera>\` Example
\`\`\`maml
<camera device-position="back" flash="auto" style="width: 100%; height: 300px;" />
\`\`\`

Capture photos or video using \`ma.createCameraContext()\`.`],

  ['44-web-view.md', `# Chapter 44: \`<web-view>\` Element

## In This Chapter
* Embedding External H5 Pages & Messaging

## \`<web-view>\` Rules
\`<web-view>\` automatically fills the entire mini-program page:

\`\`\`maml
<web-view src="https://example.com/help" bindmessage="onWebMessage" />
\`\`\``],

  ['45-page-meta.md', `# Chapter 45: \`<page-meta>\` Element

## In This Chapter
* Dynamically Altering Root Page Attributes

## \`<page-meta>\` Example
Must be the first node in a page's \`.maml\` file when used:

\`\`\`maml
<page-meta background-color="#f0f0f0" page-font-size="16px" />
\`\`\``],

  ['46-map.md', `# Chapter 46: \`<map>\` Element

## In This Chapter
* Rendering Maps, Markers, and Geographic Controls

## \`<map>\` Example
\`\`\`maml
<map id="cityMap" longitude="38.74" latitude="9.03" scale="14" markers="{{markers}}" style="width: 100%; height: 300px;" />
\`\`\`

Control the map programmatically with \`ma.createMapContext('cityMap')\`.`],

  ['47-mass-rpx.md', `# Chapter 47: MASS Introduction & \`rpx\`

## In This Chapter
* 750rpx Screen-Width Standard

## Responsive Pixels (\`rpx\`)
Macle defines every device screen width as **\`750rpx\`**. On a 375px screen, \`2rpx = 1px\`.

:::tryit
title: 750rpx Card
maml: |
  <view class="banner"><text>32rpx Padding &bull; 34rpx Text</text></view>
mass: |
  .banner { background: #04AA6D; color: #fff; padding: 32rpx; border-radius: 16rpx; font-size: 34rpx; text-align: center; }
data: |
  {}
:::`],

  ['48-mass-selectors.md', `# Chapter 48: MASS Selectors

## In This Chapter
* Class Selectors, ID Rules & Component Restrictions

## Supported Selectors
| Selector | Example | Notes |
| :--- | :--- | :--- |
| Class | \`.card { ... }\` | Recommended for all styling |
| ID | \`#header { ... }\` | Unique element styling |
| Element | \`view { ... }\` | Tag-level rules |
| Grouping | \`.a, .b { ... }\` | Shared rules |`],

  ['49-mass-import.md', `# Chapter 49: MASS \`@import\`

## In This Chapter
* Modular Stylesheet Imports

## Importing Shared Styles
\`\`\`css
/* pages/home/home.mass */
@import "../../common/theme.mass";
.title { color: #04AA6D; }
\`\`\``],

  ['50-mass-flexbox.md', `# Chapter 50: MASS Flexbox

## In This Chapter
* Building Responsive Mini-App Card Layouts

:::tryit
title: Flexbox Row & Alignment
maml: |
  <view class="flex">
    <view class="box">A</view>
    <view class="box">B</view>
    <view class="box">C</view>
  </view>
mass: |
  .flex { display: flex; justify-content: space-between; gap: 16rpx; }
  .box { flex: 1; background: #04AA6D; color: #fff; padding: 28rpx; text-align: center; border-radius: 12rpx; font-weight: bold; }
data: |
  {}
:::`],

  ['51-sjs-intro.md', `# Chapter 51: SJS Introduction

## In This Chapter
* View-Thread Execution vs. Logic Bridge

## What is SJS?
**SJS (Safe JavaScript)** runs directly in the **Rendering Layer** so formatting and gesture animations do not wait for cross-thread bridge messages.`],

  ['52-sjs-syntax.md', `# Chapter 52: SJS Syntax & Limitations

## In This Chapter
* ES5 Subset & \`module.exports\`

## Example
\`\`\`javascript
// helper.sjs
var format = function(v) { return "ETB " + v; };
module.exports = { format: format };
\`\`\`

:::note
**NOTE:** SJS uses ES5 (\`var\`, \`function\`) and cannot call \`ma.*\` APIs.
:::`],

  ['53-sjs-events.md', `# Chapter 53: SJS Response Events

## In This Chapter
* Smooth Drag Gestures with \`ownerInstance.setStyle\`

## Rendering-Layer Event Response
SJS can intercept touch events (\`touchstart\`, \`touchmove\`) and call \`instance.setStyle({ transform: ... })\` at 60fps without crossing to the Logic Layer.`],

  ['54-sjs-callmethod.md', `# Chapter 54: SJS to Logic Communication

## In This Chapter
* Calling Page Methods via \`ownerInstance.callMethod()\`

## Crossing Back to Logic
\`\`\`javascript
// Inside .sjs event handler
ownerInstance.callMethod("onGestureComplete", { offset: 120 });
\`\`\``],

  ['55-events-bind-catch.md', `# Chapter 55: Event Handling (\`bind\` vs \`catch\`)

## In This Chapter
* Bubbling (\`bindtap\`) vs. Stopping Propagation (\`catchtap\`)

## \`bind\` vs. \`catch\`
* **\`bindtap\`**: Event bubbles up to parent \`<view>\` handlers.
* **\`catchtap\`**: Stops the event from bubbling to parents.`],

  ['56-event-dataset.md', `# Chapter 56: Event Object & \`dataset\`

## In This Chapter
* Passing Parameters with \`data-*\`

:::tryit
title: Event Dataset Tap
maml: |
  <view class="card">
    <button class="btn" data-name="Espresso" bindtap="pick">Order Espresso</button>
    <button class="btn" data-name="Macchiato" bindtap="pick">Order Macchiato</button>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; display: flex; flex-direction: column; gap: 8px; }
  .btn { padding: 10px; background: #f3f4f6; border: 1px solid #ccc; border-radius: 6px; }
data: |
  {}
:::`],

  ['57-setdata-rules.md', `# Chapter 57: \`this.setData()\` Rules

## In This Chapter
* Batch Updates, Payload Limits & Avoiding Lag

## Best Practices
1. Always call \`this.setData({ key: value })\` — never mutate \`this.data\` directly.
2. Batch multiple updates into one \`setData\` call.
3. Keep each \`setData\` payload under **1024 KB**; avoid sending huge arrays unnecessarily.

:::tryit
title: Live setData Counter
maml: |
  <view class="box">
    <text class="num">{{count}}</text>
    <button class="btn" bindtap="increment">+1 setData()</button>
  </view>
mass: |
  .box { padding: 20px; background: #fff; border-radius: 8px; text-align: center; }
  .num { display: block; font-size: 36px; font-weight: bold; color: #04AA6D; margin-bottom: 12px; }
  .btn { background: #04AA6D; color: #fff; border: none; padding: 10px 18px; border-radius: 6px; }
data: |
  { "count": 0 }
:::`],

  ['58-api-routing.md', `# Chapter 58: Routing APIs

## In This Chapter
* \`ma.navigateTo\`, \`ma.redirectTo\`, \`ma.switchTab\`, \`ma.navigateBack\`

\`\`\`javascript
ma.navigateTo({ url: "/pages/detail/detail?id=5" });
ma.navigateBack({ delta: 1 });
\`\`\``],

  ['59-api-feedback.md', `# Chapter 59: Interactive Feedback APIs

## In This Chapter
* \`ma.showToast\`, \`ma.showModal\`, \`ma.showLoading\`

:::tryit
title: ma.showToast() Demo
maml: |
  <view class="card">
    <button class="btn" bindtap="showDemoToast">Trigger ma.showToast()</button>
  </view>
mass: |
  .card { padding: 20px; background: #fff; border-radius: 8px; text-align: center; }
  .btn { background: #04AA6D; color: #fff; border: none; padding: 10px 18px; border-radius: 6px; }
data: |
  {}
:::`],

  ['60-api-storage.md', `# Chapter 60: Local Storage APIs

## In This Chapter
* \`ma.setStorage\`, \`ma.getStorage\`, \`ma.removeStorage\`

\`\`\`javascript
ma.setStorageSync("userToken", "xyz");
const token = ma.getStorageSync("userToken");
ma.removeStorageSync("userToken");
\`\`\``],

  ['61-api-request.md', `# Chapter 61: Network Requests

## In This Chapter
* \`ma.request\` Headers, Methods & Callbacks

\`\`\`javascript
ma.request({
  url: "https://api.example.com/orders",
  method: "GET",
  header: { "content-type": "application/json" },
  success(res) { console.log(res.data); },
  fail(err) { console.error(err); }
});
\`\`\``],

  ['62-api-websocket.md', `# Chapter 62: WebSockets

## In This Chapter
* \`ma.connectSocket\`, Sending & Receiving Real-Time Data

\`\`\`javascript
ma.connectSocket({ url: "wss://ws.example.com" });
ma.onSocketOpen(() => ma.sendSocketMessage({ data: "ping" }));
ma.onSocketMessage((res) => console.log("Received:", res.data));
\`\`\``],

  ['63-component-setup.md', `# Chapter 63: Custom Component Setup

## In This Chapter
* \`Component()\` Constructor & \`usingComponents\`

\`\`\`json
// component.json
{ "component": true }
\`\`\`

\`\`\`json
// page.json
{ "usingComponents": { "my-card": "/components/my-card/my-card" } }
\`\`\``],

  ['64-component-props.md', `# Chapter 64: Component \`properties\` & \`data\`

## In This Chapter
* Defining Inputs, Types, and Observers

\`\`\`javascript
Component({
  properties: {
    title: { type: String, value: "Untitled" }
  },
  data: { internalCount: 0 }
});
\`\`\``],

  ['65-component-slot.md', `# Chapter 65: Component \`<slot>\`

## In This Chapter
* Single Slot & Multiple Named Slots

\`\`\`maml
<!-- Component template -->
<view class="card">
  <slot name="header"></slot>
  <slot></slot>
</view>
\`\`\``],

  ['66-component-events.md', `# Chapter 66: Component Custom Events

## In This Chapter
* \`this.triggerEvent\` to Notify Parent Pages

\`\`\`javascript
// Inside component method
this.triggerEvent("confirm", { id: 123 });
\`\`\`

\`\`\`maml
<!-- Parent page -->
<my-card bindconfirm="onCardConfirm" />
\`\`\``],

  ['67-subpackages.md', `# Chapter 67: Subpackages (\`subPackages\`)

## In This Chapter
* Code Splitting & Main Bundle Size Reduction

\`\`\`json
// app.json
{
  "pages": ["pages/index/index"],
  "subPackages": [
    { "root": "packageShop", "pages": ["pages/cart/cart"] }
  ]
}
\`\`\``],

  ['68-preload-rule.md', `# Chapter 68: Preload Rules (\`preloadRule\`)

## In This Chapter
* Background Downloading of Subpackages

\`\`\`json
// app.json
{
  "preloadRule": {
    "pages/index/index": { "network": "all", "packages": ["packageShop"] }
  }
}
\`\`\``],

  ['69-security-rules.md', `# Chapter 69: Security Rules

## In This Chapter
* Frontend Hardening, Token Storage & Injection Defense

## Security Checklist
* Never store secrets or signing private keys inside mini-program JS code.
* Always use **HTTPS** (\`https://\`) and **WSS** (\`wss://\`) endpoints.
* Validate user input on your backend server, not only in MAML/JS.`],

  ['70-building-release.md', `# Chapter 70: Building & Release

## In This Chapter
* Compiling \`app.zip\`, \`signSetting\`, and Portal Sandbox Testing

## Release Pipeline
1. Configure your RSA key in **Signature Private Key Management** (\`signSetting\`).
2. Run **Packing** in Macle DevTools to export the signed \`app.zip\` bundle.
3. Upload to the Super App portal for sandbox testing and production release.`]
];

for (const [file, body] of chapters36to70) {
  writeCh(file, body);
}
console.log('Generated chapters 36-70.');
