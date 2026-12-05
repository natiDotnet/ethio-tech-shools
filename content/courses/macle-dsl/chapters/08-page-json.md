# Chapter 8: `page.json` Configuration

> A page’s `.json` file overrides the global `window` settings from `app.json` for that single page—such as changing the title bar color or enabling pull-down refresh.

## In This Chapter
* Page-Level Navigation Overrides
* Pull-Down Refresh & Custom Components

## `page.json` Example
Each page can override `app.json`'s `window` properties in its own `.json` file:

```json
{
  "navigationBarTitleText": "Order Details",
  "navigationBarBackgroundColor": "#282A35",
  "navigationBarTextStyle": "white",
  "enablePullDownRefresh": true,
  "usingComponents": {}
}
```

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
:::
