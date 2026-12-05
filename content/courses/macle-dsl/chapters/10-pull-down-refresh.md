# Chapter 10: Page Pull-Down Refresh

> Macle provides built-in page hooks for `onPullDownRefresh()` (swipe down to reload) and `onReachBottom()` (infinite scroll when reaching the bottom).

## In This Chapter
* `onPullDownRefresh`
* `onReachBottom` Infinite Scroll

## Enabling Pull-Down Refresh
1. Set `"enablePullDownRefresh": true` in `page.json`.
2. Handle `onPullDownRefresh()` in `page.js` and stop the spinner with `ma.stopPullDownRefresh()`:

```javascript
Page({
  onPullDownRefresh() {
    this.fetchLatestData(() => ma.stopPullDownRefresh());
  },
  onReachBottom() {
    this.loadMoreItems();
  }
});
```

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
:::
