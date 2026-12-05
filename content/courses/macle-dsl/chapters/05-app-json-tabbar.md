# Chapter 5: `app.json` TabBar

> The `tabBar` section in `app.json` creates a persistent bottom navigation bar with 2 to 5 tabs, custom icons, and active highlight colors.

## In This Chapter
* Bottom Tabs & Icons
* Active Colors & `list` Setup

## Configuring `tabBar`
Add a bottom navigation bar in `app.json` with 2 to 5 items:

```json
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
```

:::note
**NOTE:** Every `pagePath` inside `tabBar.list` must also be registered in `app.json`'s `pages` array.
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
:::
