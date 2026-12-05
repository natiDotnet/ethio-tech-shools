# Chapter 4: `app.json` Window

> The `window` object in `app.json` controls the default top navigation bar color, title text, and background appearance across all pages.

## In This Chapter
* Navigation Bar Colors & Title
* Text Style & Background Colors

## Window Configuration
```json
{
  "window": {
    "navigationBarBackgroundColor": "#04AA6D",
    "navigationBarTextStyle": "white",
    "navigationBarTitleText": "Macle Store",
    "backgroundColor": "#f5f5f5",
    "backgroundTextStyle": "dark"
  }
}
```

| Property | Type | Description |
| :--- | :--- | :--- |
| `navigationBarBackgroundColor` | HexColor | Top bar background color |
| `navigationBarTextStyle` | String | `black` or `white` |
| `navigationBarTitleText` | String | Top bar title text |
| `backgroundColor` | HexColor | Window pull-down background |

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
:::
