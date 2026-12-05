const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, 'content', 'chapters');

const explanations = {
  '40-image.md': '`<image>` displays JPG, PNG, SVG, and GIF images in MAML, with `mode` options (`aspectFit`, `aspectFill`, `widthFix`) to control cropping and scaling.',
  '41-video.md': '`<video>` embeds a native video player with playback controls, fullscreen support, and programmatic control via `ma.createVideoContext()`.',
  '42-audio.md': '`<audio>` plays music or voice clips inside your page and can be controlled from JavaScript using `ma.createAudioContext()`.',
  '43-camera.md': '`<camera>` embeds the device camera directly inside your MAML layout for taking photos, recording video, or scanning QR codes.',
  '44-web-view.md': '`<web-view>` hosts an external H5 web page inside your mini-program, automatically filling the entire screen and supporting page messaging.',
  '45-page-meta.md': '`<page-meta>` is a special root node that lets you dynamically update page-level properties like background color and root font size from MAML.',
  '46-map.md': '`<map>` renders an interactive map with markers, user location, and zoom controls, paired with `ma.createMapContext()`.',
  '47-mass-rpx.md': 'MASS (Macle Style Sheets) styles MAML components using CSS syntax plus `rpx` (responsive pixels), where every phone screen width equals `750rpx`.',
  '48-mass-selectors.md': 'MASS supports class, ID, element, and grouped selectors so you can target components cleanly while keeping styles scoped to each page.',
  '49-mass-import.md': '`@import` lets you split shared colors, typography, and spacing into reusable `.mass` files and import them into `app.mass` or any page.',
  '50-mass-flexbox.md': 'Flexbox (`display: flex`) is the primary layout system in MASS for aligning rows, columns, cards, and responsive grids.',
  '51-sjs-intro.md': 'SJS (Safe JavaScript) is a lightweight scripting language that runs directly in the Rendering Layer to format data or drive animations without bridge lag.',
  '52-sjs-syntax.md': 'SJS uses an ES5-compatible subset (`var`, `function`, `module.exports`) and is isolated from `ma.*` APIs so it remains fast and safe on the view thread.',
  '53-sjs-events.md': 'SJS response events let you handle `touchstart` and `touchmove` gestures directly on the rendering thread using `instance.setStyle()` for smooth 60fps UI.',
  '54-sjs-callmethod.md': 'When an SJS gesture finishes on the rendering layer, `ownerInstance.callMethod()` bridges back to call a method on your `Page()` in the Logic Layer.',
  '55-events-bind-catch.md': 'Macle event attributes connect UI taps to Page JS functions: `bindtap` lets the event bubble up to parent views, while `catchtap` stops bubbling.',
  '56-event-dataset.md': 'HTML-style `data-*` attributes let you attach custom values (like item IDs or names) to MAML elements and read them in `event.currentTarget.dataset`.',
  '57-setdata-rules.md': '`this.setData()` is the bridge that updates your UI from Page JS. Batch updates together and keep payloads under 1024 KB to avoid lag.',
  '58-api-routing.md': 'Macle’s routing APIs (`ma.navigateTo`, `ma.redirectTo`, `ma.switchTab`, `ma.navigateBack`) let you navigate between pages programmatically from JS.',
  '59-api-feedback.md': 'Interactive feedback APIs (`ma.showToast`, `ma.showModal`, `ma.showLoading`) display native alerts, loading spinners, and confirmation dialogs.',
  '60-api-storage.md': 'Local storage APIs (`ma.setStorage`, `ma.getStorage`, `ma.removeStorage`) persist small key-value data on the user’s device across sessions.',
  '61-api-request.md': '`ma.request()` sends HTTPS network requests to your backend APIs with custom headers, HTTP methods, and success/fail callbacks.',
  '62-api-websocket.md': 'Macle WebSocket APIs (`ma.connectSocket`, `ma.sendSocketMessage`, `ma.onSocketMessage`) enable real-time, two-way communication for chat or live updates.',
  '63-component-setup.md': 'Custom components let you package reusable UI and logic using `Component()`, then register them in any page’s `.json` via `usingComponents`.',
  '64-component-props.md': 'Inside `Component()`, `properties` defines the public inputs passed from a parent page, while `data` holds the component’s private internal state.',
  '65-component-slot.md': '`<slot>` lets a parent page inject custom MAML markup inside a custom component, supporting both single default slots and multiple named slots.',
  '66-component-events.md': 'Custom components communicate back to their parent page by calling `this.triggerEvent("eventName", detail)`, which the parent listens to with `bindeventName`.',
  '67-subpackages.md': 'Subpackages (`subPackages` in `app.json`) split your mini-program into smaller bundles so users only download the main package at first launch.',
  '68-preload-rule.md': '`preloadRule` in `app.json` downloads subpackages silently in the background when a user visits a specific page, making navigation feel instant.',
  '69-security-rules.md': 'Macle security rules protect user data: keep secrets on your backend, enforce HTTPS/WSS, and validate all inputs server-side.',
  '70-building-release.md': 'Preparing a Macle mini-program for launch involves signing with an RSA private key (`signSetting`), packing `app.zip`, and testing in the Super App portal.',
  '71-ma-system-base.md': 'System & Base APIs (`ma.getSystemInfoSync`, `ma.canIUse`, `ma.getUpdateManager`) let your app inspect device dimensions, check API support, and manage updates.',
  '72-ma-media-camera.md': 'Media & Camera APIs (`ma.chooseImage`, `ma.previewImage`, `ma.createCameraContext`) give your mini-program access to photos, video, audio, and the camera.',
  '73-ma-files.md': 'File System APIs (`ma.getFileSystemManager()`, `ma.downloadFile`, `ma.uploadFile`) let your app read, write, download, upload, and open documents locally.',
  '74-ma-device-scan.md': 'Device APIs (`ma.scanCode`, `ma.getClipboardData`, `ma.getBatteryInfo`, `ma.makePhoneCall`) integrate QR scanning, clipboard, battery, and phone calls.',
  '75-ma-location-map.md': 'Location APIs (`ma.getLocation`, `ma.createMapContext`) retrieve GPS coordinates and control interactive maps inside your mini-program.',
  '76-ma-bluetooth.md': 'Bluetooth Low Energy (BLE) APIs (`ma.openBluetoothAdapter`, `ma.createBLEConnection`) let your mini-program discover, connect to, and communicate with nearby BLE hardware.',
  '77-ma-auth-payment.md': 'Auth & Payment APIs (`ma.getAuthCode`, `ma.getOpenUserInfo`, `ma.tradePay`) connect your mini-program to Super App user login and checkout.',
  '78-ma-quick-index.md': 'This quick index groups all core and extended `ma.*` APIs by category so you can find the right interface in seconds.'
};

let updated = 0;
for (const [file, exp] of Object.entries(explanations)) {
  const p = path.join(DIR, file);
  let text = fs.readFileSync(p, 'utf8');
  const lines = text.split('\n');
  if (lines[2] && lines[2].startsWith('> ')) {
    lines[2] = `> ${exp}`;
  } else {
    lines.splice(1, 0, '', `> ${exp}`);
  }
  fs.writeFileSync(p, lines.join('\n'), 'utf8');
  updated++;
}
console.log('Updated explanations for chapters 40-78:', updated);

